import {spawnSync} from 'node:child_process';
import {mkdirSync,copyFileSync,writeFileSync,statSync,readFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
const root=resolve('tools/.preview/hero-lab-package/hero-lab');
const bin=join(process.env.TEMP,'rp-hero-tools/ffmpeg-9.1-essentials_build/bin');
const source=resolve('theme/rp-usados/assets/hero/v2/hero-mobile-v4-1080-crf18.mp4');
mkdirSync(join(root,'media'),{recursive:true});
function run(name,args){const r=spawnSync(join(bin,name+'.exe'),args,{encoding:'utf8',maxBuffer:20e6});if(r.status!==0)throw Error(r.stderr);return r.stdout;}
const rows=[];
copyFileSync(source,join(root,'media/original.mp4'));
for(const fps of [48,30])for(const gop of [4,2,1]){
 const id=`720-${fps}-g${gop}`, output=join(root,'media',id+'.mp4');
 run('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',source,'-an','-vf',`scale=720:1280:flags=lanczos,fps=${fps}`,'-c:v','libx264','-preset','slow','-crf','18','-profile:v','high','-pix_fmt','yuv420p','-g',String(gop),'-keyint_min',String(gop),'-sc_threshold','0','-bf','0','-movflags','+faststart','-t','3',output]);
 run('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',output,'-frames:v','1',join(root,'media',id+'-poster.png')]);
 const meta=JSON.parse(run('ffprobe',['-v','error','-select_streams','v:0','-show_streams','-show_format','-show_frames','-of','json',output]));
 const s=meta.streams[0], frames=meta.frames, keys=frames.map((f,i)=>f.key_frame?i:null).filter(x=>x!==null);
 if(s.width!==720||s.height!==1280||frames.length!==fps*3||Math.abs(Number(meta.format.duration)-3)>.001||frames.some(f=>f.pict_type==='B')||keys.some((x,i)=>x!==i*gop))throw Error('Invalid encode '+id);
 rows.push({id,fps,gop,width:s.width,height:s.height,frames:frames.length,keyframes:keys.length,duration:Number(meta.format.duration),bytes:statSync(output).size,bitrate:Number(meta.format.bit_rate),sha256:createHash('sha256').update(readFileSync(output)).digest('hex')});
 console.log(JSON.stringify(rows.at(-1)));
}
run('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',source,'-frames:v','1',join(root,'media/original-poster.png')]);
rows.unshift({id:'original',fps:48,gop:4,width:1080,height:1920,frames:144,keyframes:36,duration:3,bytes:statSync(source).size,bitrate:Math.round(statSync(source).size*8/3),sha256:createHash('sha256').update(readFileSync(source)).digest('hex')});
writeFileSync(join(root,'encodings.json'),JSON.stringify({source:'Existing approved RC3 mobile MP4 (derived encodes, not a new Blender render)',rows},null,2));
