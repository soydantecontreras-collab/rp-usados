/** Real WP/head regression for scoped RC3 metadata; never targets an external DB. */
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {startGestionFixture,root} from './gestion-fixture-runtime.mjs';
import {chromium,browserOptions} from './browser-runtime.mjs';
const out=resolve(root,'tools/.preview/seo-http'),report={checks:[],pages:[],limitations:['Loopback WordPress/SQLite; not hosting, physical phones or remote social previews.']};
await mkdir(out,{recursive:true});
const check=(name,ok)=>{assert(ok,name);report.checks.push(name);};
let fixture,browser;
const fixtureCode=await readFile(resolve(root,'tests/seo/fixture.php'),'utf8');
const blueprint=staticHome=>({preferredVersions:{php:'8.3',wp:'6.8'},steps:[
{step:'activatePlugin',pluginPath:'rp-usados-security/rp-usados-security.php'},
{step:'activateTheme',themeFolderName:'rp-usados'},
{step:'setSiteOptions',options:{blogname:'RP Usados',blogdescription:'',permalink_structure:'/%postname%/',blog_public:'1'}},
{step:'runPHP',code:"<?php require '/wordpress/wp-load.php'; ?>"+fixtureCode},
...(staticHome?[{step:'runPHP',code:"<?php require '/wordpress/wp-load.php'; $s=json_decode(file_get_contents('/gestion-output/seo-state.json'),true); update_option('show_on_front','page');update_option('page_on_front',$s['front']);flush_rewrite_rules();"}]:[])
]});
// Embed the fixture in a local blueprint, without a web endpoint or production route.
try{
browser=await chromium.launch(browserOptions());
for(const staticHome of [false,true]){
fixture=await startGestionFixture({port:9554,out:resolve(out,staticHome?'static':'dynamic'),blueprint:blueprint(staticHome),requiresAccounts:false,readyPath:'/'});
const state=JSON.parse(await readFile(resolve(fixture.out,'seo-state.json'),'utf8'));report.runtime={wp:state.wp,php:state.php,db:state.db};
const context=await browser.newContext({viewport:{width:1440,height:1000}});
await context.route('**/*',r=>new URL(r.request().url()).origin===fixture.url?r.continue():r.abort());
const page=await context.newPage();
const rows=staticHome?[['static-home','/'],['static-home-utm','/?utm_source=qa']]:[
['home','/'],['home-utm','/?utm_source=qa'],['archive','/vehiculos/'],['archive-utm','/vehiculos/?utm_source=qa'],['archive-numbered','/vehiculos/page/2/'],
...Object.entries(state.records).map(([name,r])=>[name,r.path]),['vehicle-utm',state.records.disponible.path+'?utm_source=qa'],
['preview',state.records.disponible.path+'?preview=true'],['other',new URL(state.other).pathname],['search','/?s=qa'],['404','/qa-not-a-page/'],['gestion','/gestion/']];
for(const [name,path] of rows){
const response=await page.goto(fixture.url+path,{waitUntil:'domcontentloaded'});
const data=await page.evaluate(()=>({description:[...document.querySelectorAll('meta[name="description"]')].map(x=>x.content),og:[...document.querySelectorAll('meta[property^="og:"]')].map(x=>({key:x.getAttribute('property'),value:x.content})),canonical:[...document.querySelectorAll('link[rel="canonical"]')].map(x=>x.href),wa:[...document.querySelectorAll('main a[href*="wa.me/"]')].map(x=>x.href),hours:document.body.innerText.includes('Horarios:'),pending:document.body.innerText.includes('Horarios: [dato pendiente'),injected:document.head.querySelectorAll('b,img,script[src*="evil"]').length,head:document.head.innerHTML}));
const excluded=['borrador','protegido','preview','other','search','404','gestion'].includes(name);
check(name+': no injected metadata markup',data.injected===0);
if(excluded){check(name+': no commercial description',data.description.length===0);check(name+': no public OG',data.og.length===0);}
else{
 const og=Object.fromEntries(data.og.map(x=>[x.key,x.value]));
 check(name+': exactly one relevant description',data.description.length===1&&data.description[0].includes('RP Usados')&&data.description[0].includes('Ciudadela'));
 check(name+': unique OG properties',data.og.length===10&&new Set(data.og.map(x=>x.key)).size===10);
 check(name+': canonical exactly once',data.canonical.length===1);
 check(name+': OG/canonical agree',og['og:url']===data.canonical[0]&&!og['og:url'].includes('utm_'));
 check(name+': description matches OG',og['og:description']===data.description[0]);
 check(name+': free content never copied',!data.head.includes('PRECIO_SECRETO_EN_LISTADOS_98765'));
 const institution=['home','home-utm','archive','archive-utm','archive-numbered','sin-foto','static-home','static-home-utm'].includes(name);
 check(name+': appropriate existing image',institution?og['og:image'].endsWith('/assets/institutional/local-institucional-960.jpg'):og['og:image'].includes('/uploads/'));
 const imageResponse=await context.request.get(og['og:image']);check(name+': OG photo returns image',imageResponse.ok()&&imageResponse.headers()['content-type'].startsWith('image/'));
 check(name+': valid photo dimensions',Number(og['og:image:width'])>0&&Number(og['og:image:height'])>0);
 if(['home','home-utm','static-home','static-home-utm'].includes(name)){check(name+': clean Home canonical',data.canonical[0]===fixture.url+'/');check(name+': no unconfirmed timetable',!data.hours&&!data.pending);}
 if(name.startsWith('archive'))check(name+': clean archive canonical',data.canonical[0]===fixture.url+'/vehiculos/');
 if(['disponible','reservado','vendido'].includes(name)){check(name+': stock state in description',data.description[0].toLowerCase().includes(name));const text=new URL(data.wa[0]).searchParams.get('text');check(name+': WhatsApp exact readable parts',text==='Hola, quiero consultar por esta unidad. | '+state.records[name].title+' | '+fixture.url+state.records[name].path);check(name+': WhatsApp text has readable quotes and ampersand',text.includes('“Unidad” & prueba')&&!/&#[0-9]+;|&amp;|&quot;/.test(text));}
 if(['home','home-utm','archive','archive-utm','archive-numbered'].includes(name))check(name+': no list price in metadata',!data.head.includes('98765')&&!data.head.includes('TST'));
}
report.pages.push({name,status:response.status(),description:data.description,og:data.og,canonical:data.canonical,wa:data.wa});
}
if(!staticHome){
for(const path of ['/wp-json/rp-usados/v1/gestion/vehiculos','/?rest_route=/rp-usados/v1/gestion/vehiculos']){const r=await context.request.get(fixture.url+path);check(path+': private REST denied/noindex',r.status()===401&&r.headers()['x-robots-tag'].includes('noindex'));}
const sitemapIndex=await context.request.get(fixture.url+'/wp-sitemap.xml');
const indexXml=await sitemapIndex.text();
check('sitemap index excludes authors and the sample-only post sitemap',sitemapIndex.ok()&&!/wp-sitemap-users|wp-sitemap-posts-post-/.test(indexXml));
const pagesXml=await (await context.request.get(fixture.url+'/wp-sitemap-posts-page-1.xml')).text();
check('page sitemap retains a regular page and excludes the sample',pagesXml.includes(state.other)&&!pagesXml.includes('/pagina-ejemplo/'));
const vehiclesXml=await (await context.request.get(fixture.url+'/wp-sitemap-posts-vehiculo-1.xml')).text();
check('vehicle sitemap retains published vehicles and excludes drafts',vehiclesXml.includes(state.records.disponible.path)&&!vehiclesXml.includes(state.records.borrador.path));
}
await context.close();await fixture.stop();fixture=null;
}
report.passed=report.checks.length;await writeFile(resolve(out,'report.json'),JSON.stringify(report,null,2));console.log('SEO HTTP: '+report.passed+' checks passed.');
}finally{await browser?.close();await fixture?.stop();}
