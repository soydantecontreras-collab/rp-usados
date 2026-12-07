export function startTelemetry(config) {
  const video=document.querySelector('.hero-video'), samples=[], seeks=[], events=[],downloads=[];
  let requestedAt=0, activeAt=0, moving=false, lastScroll=scrollY, callback=0, rendered=0;
  const started=performance.now();
  const percentile=(values,p)=>{const s=values.filter(Number.isFinite).sort((a,b)=>a-b);return s.length?s[Math.min(s.length-1,Math.floor((s.length-1)*p))]:null;};
  const push=(list,item)=>{list.push(item);if(list.length>4000)list.shift();};
  video.addEventListener('seeking',()=>{requestedAt=performance.now();});
  video.addEventListener('seeked',()=>{if(requestedAt)push(seeks,performance.now()-requestedAt);});
  for(const name of ['loadedmetadata','loadeddata','canplay','waiting','stalled','error'])video.addEventListener(name,()=>push(events,{name,at:performance.now()-started,readyState:video.readyState,currentTime:video.currentTime}));
  function presented(now,meta){
    push(samples,{at:now,mediaTime:meta.mediaTime,frames:meta.presentedFrames,processingMs:meta.processingDuration==null?null:meta.processingDuration*1000,target:window.__RP_V2__?.targetTime??0,scrollY,moving});
    if(moving)rendered++;
    callback=video.requestVideoFrameCallback(presented);
  }
  if(video.requestVideoFrameCallback)callback=video.requestVideoFrameCallback(presented);
  let durationMoving=0,previous=performance.now();
  function track(now){const moved=Math.abs(scrollY-lastScroll)>.1;if(moved){if(!moving)activeAt=now;moving=true;lastScroll=scrollY;}else if(now-activeAt>160)moving=false;
    if(moved)activeAt=now;
    if(moving&&now-previous<250)durationMoving+=now-previous;
    previous=now;requestAnimationFrame(track);}
  requestAnimationFrame(track);
  const panel=document.createElement('details');panel.className='lab-metrics';panel.innerHTML='<summary>Mediciones · '+config.label+'</summary><pre aria-live="off"></pre><button type="button" data-export>Descargar JSON</button><button type="button" data-download>Medir descarga red / caché</button><p>Inicio frío: cerrá la página y borrá su caché. Caliente: repetí el mismo enlace. El botón descarga sólo el video actual, primero con reload y después force-cache; no purga ni certifica la caché CDN. Memoria GPU: no disponible.</p><a href="/hero-lab/">Todas las variantes</a>';
  document.body.append(panel);
  function report(){
    const relevant=samples.filter(s=>s.moving), gaps=[];
    for(let i=1;i<relevant.length;i++)if(relevant[i].at-relevant[i-1].at<1000)gaps.push(relevant[i].at-relevant[i-1].at);
    const resource=performance.getEntriesByType('resource').find(r=>r.name===video.currentSrc);
    return {profile:config,ua:navigator.userAgent,viewport:{width:innerWidth,height:innerHeight,dpr:devicePixelRatio},duration:video.duration,source:video.currentSrc,instrumentationStartedAtMs:started,firstFrameFromNavigationMs:samples.length?samples[0].at:null,firstPresentedMs:samples.length?samples[0].at-started:null,seekCount:seeks.length,seekP50Ms:percentile(seeks,.5),seekP95Ms:percentile(seeks,.95),actualPresentedSamples:samples.length,presentationsWhileScrolling:rendered,scrollingMs:durationMoving,presentationsPerMovingSecond:durationMoving>0?rendered/(durationMoving/1000):null,presentationGapP95Ms:percentile(gaps,.95),targetErrorP95Ms:percentile(relevant.map(s=>Math.abs(s.target-s.mediaTime)*1000),.95),resource:resource?{duration:resource.duration,transferSize:resource.transferSize,encodedBodySize:resource.encodedBodySize,decodedBodySize:resource.decodedBodySize}:null,downloads,jsHeapBytes:performance.memory?.usedJSHeapSize??null,gpuMemoryBytes:null,frameCallbackSupported:!!video.requestVideoFrameCallback,events,samples,seeks};
  }
  window.__RP_LAB_REPORT__=report;
  let timer=setInterval(()=>{if(panel.open){const r=report();panel.querySelector('pre').textContent=JSON.stringify({...r,samples:undefined,seeks:undefined,events:undefined},null,2);}},500);
  panel.querySelector('[data-export]').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(report(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='rp-hero-'+config.id+'.json';a.click();URL.revokeObjectURL(url);});
  panel.querySelector('[data-download]').addEventListener('click',async event=>{const button=event.currentTarget;if(!video.currentSrc)return;button.disabled=true;try{for(const cache of ['reload','force-cache']){const t=performance.now();const response=await fetch(video.currentSrc,{cache});if(!response.ok)throw Error('HTTP '+response.status);const buffer=await response.arrayBuffer();downloads.push({cache,at:performance.now(),durationMs:performance.now()-t,bytes:buffer.byteLength,cdnStatus:response.headers.get('x-cdn-cache-status'),cacheControl:response.headers.get('cache-control')});}}catch(error){events.push({name:'download-error',message:String(error)});}finally{button.disabled=false;}});
  window.addEventListener('pagehide',()=>{clearInterval(timer);if(callback)video.cancelVideoFrameCallback(callback);},{once:true});
}
