'use strict';
const $=id=>document.getElementById(id), memory=new Map(), store={get(k){if(memory.has(k))return memory.get(k);try{return localStorage.getItem('lacos-v1-'+k)}catch{return null}},set(k,v){memory.set(k,String(v));try{localStorage.setItem('lacos-v1-'+k,String(v))}catch{}}};
let manifest,pages=[],doubleSpreads=[],singleSpreads=[],step=0,busy=false,reading=false,closing=false,resuming=false,resumeTarget=0,motionId=0,single=matchMedia('(max-width:700px), (max-height:500px) and (pointer:coarse)').matches,zoom=1,muted=store.get('sound')!=='on',audio,rx=-8,ry=-23,scale=1,panX=0,panY=0,drag=null,previousFocus,selectedView='front',artView='front',artZoom=1;
const exhibit=$('exhibit'),reader=$('reader'),model=$('model'),stage=$('stage'),book=$('book'),flip=$('flip'),left=$('left').querySelector('img'),right=$('right').querySelector('img'),frontFlip=flip.querySelector('.flip-front img'),backFlip=flip.querySelector('.flip-back img'),cache=new Map(),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function preload(p){if(!p)return;if(cache.has(p.src))return cache.get(p.src);const im=new Image();im.src=p.src;cache.set(p.src,im);if(cache.size>12)cache.delete(cache.keys().next().value);return im}
function assign(el,p){if(el.getAttribute('src')!==p.src)el.src=p.src;el.alt=p.label;el.draggable=false;el.classList.toggle('panorama',!!p.panorama)}
function ready(p){const im=preload(p);return im?Promise.race([im.decode().catch(()=>{}),wait(500)]):Promise.resolve()}
function cleanMotion(){flip.style.removeProperty('--turn-time');flip.hidden=true;flip.className='flip';book.classList.remove('opening','cover-opening','cover-closing','cover-preparing','single-closing','end-closing','single-end-closing');$('left').style.visibility='';}
function lockNavigation(){ $('prev').disabled=$('next').disabled=$('progress').disabled=$('layout').disabled=true; }
function unlockNavigation(){ $('progress').disabled=$('layout').disabled=false; }
function rotate(smooth=true){$('zoomReset3d').textContent=Math.round(scale*100)+'%';$('zoomOut3d').disabled=scale<=.65;$('zoomIn3d').disabled=scale>=2.5;model.classList.toggle('dragging',!smooth);model.style.transform=`translate(${panX}px,${panY}px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`}
function view(name){selectedView=name;panX=panY=0;rx=name==='spine'?0:-4;ry={front:-12,spine:90,back:180}[name];rotate();document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('selected',b.dataset.view===name))}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>view(b.dataset.view));
// Pointer capture makes rotation and pinch work even outside the book surface.
const pointers=new Map();let stageGesture=null;
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y), midpoint=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function clampPan(){const maxX=Math.max(0,(model.offsetWidth*scale-stage.clientWidth)/2+30),maxY=Math.max(0,(model.offsetHeight*scale-stage.clientHeight)/2+30);panX=scale<=1?0:clamp(panX,-maxX,maxX);panY=scale<=1?0:clamp(panY,-maxY,maxY)}
function modelZoomAt(value,x,y){const old=scale;scale=clamp(value,.65,2.5);if(x!=null&&scale!==old){const r=stage.getBoundingClientRect(),cx=x-r.left-r.width/2,cy=y-r.top-r.height/2;panX=cx-(cx-panX)*scale/old;panY=cy-(cy-panY)*scale/old}clampPan();rotate(false)}
stage.addEventListener('pointerdown',e=>{if(e.button!==0||reading||closing)return;const pt={x:e.clientX,y:e.clientY};pointers.set(e.pointerId,pt);stage.setPointerCapture(e.pointerId);if(pointers.size===1){stageGesture={start:pt,rx,ry,panX,panY,pan:scale>1.001||e.shiftKey,hit:!!e.target.closest('.model'),moved:false,multi:false}}else if(pointers.size===2){const [a,b]=pointers.values();Object.assign(stageGesture,{multi:true,moved:true,pinch:Math.max(1,distance(a,b)),scale,center:midpoint(a,b),panX,panY})}});
stage.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId)||!stageGesture)return;const pt={x:e.clientX,y:e.clientY};pointers.set(e.pointerId,pt);const g=stageGesture;if(pointers.size>=2){const [a,b]=pointers.values(),c=midpoint(a,b);scale=clamp(g.scale*distance(a,b)/g.pinch,.65,2.5);panX=g.panX+c.x-g.center.x;panY=g.panY+c.y-g.center.y;clampPan();rotate(false);return}if(g.multi)return;const dx=pt.x-g.start.x,dy=pt.y-g.start.y;if(Math.hypot(dx,dy)>6)g.moved=true;if(!g.moved)return;if(g.pan){panX=g.panX+dx;panY=g.panY+dy;clampPan()}else{ry=g.ry+dx*.55;rx=clamp(g.rx-dy*.4,-65,65);document.querySelectorAll('[data-view]').forEach(b=>b.classList.remove('selected'))}rotate(false)});
function endStage(e){if(!pointers.has(e.pointerId))return;const g=stageGesture;pointers.delete(e.pointerId);if(pointers.size)return;stageGesture=null;model.classList.remove('dragging');if(e.type==='pointerup'&&g?.hit&&!g.moved&&!g.multi&&distance(g.start,{x:e.clientX,y:e.clientY})<=6)openAt(savedIndex())}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(ev,endStage);
// Wheel works directly over the book; no Ctrl or toolbar is required.
stage.addEventListener('wheel',e=>{e.preventDefault();modelZoomAt(scale*Math.exp(-e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?stage.clientHeight:1)*.0015),e.clientX,e.clientY)},{passive:false});
stage.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openAt(savedIndex());return}if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')ry-=15;if(e.key==='ArrowRight')ry+=15;if(e.key==='ArrowUp')rx=clamp(rx-10,-65,65);if(e.key==='ArrowDown')rx=clamp(rx+10,-65,65);rotate()});
function playPaper(){if(muted)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();let b=audio.createBuffer(1,Math.floor(audio.sampleRate*.24),audio.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/a.length)**2;const src=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain();src.buffer=b;f.type='bandpass';f.frequency.value=1600;f.Q.value=.7;g.gain.value=.09;src.connect(f).connect(g).connect(audio.destination);src.start()}catch{}}
function soundUI(){$('sound').setAttribute('aria-pressed',String(!muted));$('sound').title=muted?'Ativar som de papel':'Desativar som de papel'}soundUI();$('sound').onclick=()=>{muted=!muted;store.set('sound',muted?'off':'on');soundUI();playPaper()};
// Keep persisted indices tied to the original PDF, not to display spreads.
function spreads(){return single?singleSpreads:doubleSpreads}
function maxStep(){return spreads().length-1}
function currentIndex(){return spreads()[step].index}
function stepForIndex(i){const list=spreads();const exact=list.findIndex(s=>s.indices.includes(i));return exact>=0?exact:0}
function faces(s=step){return spreads()[s].faces}
function render(save=true){const i=currentIndex(),visible=faces();if(single)assign(right,visible[0]);else{assign(left,visible[0]);assign(right,visible[1])}const numbered=visible.flatMap(p=>p.num?[p.num,...(p.endNum?[p.endNum]:[])]:[]);$('counter').textContent=numbered.length?`Pág. ${numbered.join(' – ')} / ${manifest.totalPaginasPDF}`:i<2?'Guardas iniciais':'Guardas finais';const n=numbered.at(-1)??(i<2?1:manifest.totalPaginasPDF),ch=manifest.capitulos.filter(c=>c.paginaPDF<=n).at(-1);$('chapter').textContent=i<2?'Edição de coleção':i>=pages.length-2?'Fim da leitura':ch?.titulo||'Laços de Esperança';$('prev').disabled=busy||step<=0;$('next').disabled=busy||step>=maxStep();$('left').title=i===0?'Fechar livro pela capa':i>=pages.length-2?'Voltar à página anterior':'';$('right').title=i<2?(single&&i===0?'Esquerda: fechar · Direita: avançar':'Avançar'):i>=pages.length-2?(single?(i===pages.length-1?'Esquerda: voltar · Direita: fechar':'Esquerda: voltar · Direita: avançar'):'Fechar livro pela guarda final'):'';book.classList.toggle('final-guards',i>=pages.length-2);$('progress').max=maxStep();$('progress').value=step;$('progress').setAttribute('aria-valuetext',$('counter').textContent);$('pageText').textContent=visible.filter(p=>!p.blank).map(p=>p.num?`Página ${p.num}${p.endNum?' – '+p.endNum:''}\n\n${p.text||'[Página ilustrada]'}`:p.label).join('\n\n──────────\n\n');const ratio=i/(pages.length-1);$('leftStack').style.transform=`translate(${-Math.round(3+ratio*4)}px,${Math.round(1+ratio*5)}px)`;$('rightStack').style.transform=`translate(${Math.round(3+(1-ratio)*4)}px,${Math.round(1+(1-ratio)*5)}px)`;for(let k=Math.max(0,step-2);k<=Math.min(maxStep(),step+2);k++)faces(k).forEach(preload);if(save)store.set('page-v07',i)}
async function openAt(index=0){
 if(!manifest||reading||closing)return;
 const id=++motionId; reading=true; busy=true;
 const destination=stepForIndex(index);
 resuming=destination>0;resumeTarget=destination;step=0;
 cleanMotion(); applyLayout(); render(!resuming); lockNavigation();
 const openingCover=!single&&!reduced;
 const cover={src:manifest.capa,label:'Capa'};
 await Promise.all([ready(pages[0]),...(single?[]:[ready(pages[1])]),...(openingCover?[ready(cover)]:[])]);
 if(id!==motionId||!reading)return;
 if(openingCover){
   flip.className='flip forward hard-cover';assign(frontFlip,cover);assign(backFlip,pages[0]);
   book.classList.add('cover-preparing');flip.hidden=false;
 }
 document.body.classList.add('reading');exhibit.hidden=true;reader.hidden=false;
 $('close').focus({preventScroll:true});
 if(openingCover){
   void book.offsetWidth; book.classList.remove('cover-preparing');book.classList.add('cover-opening');flip.classList.add('turn');
   await wait(690);if(id!==motionId)return;
 }else if(!reduced){book.classList.add('opening');await wait(600);if(id!==motionId)return;}
 cleanMotion();
 if(resuming&&!reduced){
   // For long distances, a continuous sequence of representative spreads, then the exact saved spread.
   const count=Math.min(destination,18), path=Array.from({length:count},(_,k)=>Math.round((k+1)*destination/count));
   for(let k=0;k<path.length;k++){
     const upcoming=path.slice(k,k+4);for(const d of upcoming){faces(d).forEach(preload);}
     const duration=path.length<=3?320:Math.round(125+170*Math.pow((k+1)/path.length,4));
     if(!await animateTo(path[k],id,duration,false))return;
   }
 }else if(resuming){step=destination;}
 if(id!==motionId||!reading)return;
 resuming=false;busy=false;unlockNavigation();render();
}
function applyLayout(){book.classList.toggle('single',single);document.body.classList.toggle('double-mobile',!single);$('layout').title=single?'Exibir duas páginas':'Exibir uma página';$('layout').setAttribute('aria-pressed',String(single));setZoom(1)}
async function closeBook(atEnd=false){
 if(!reading||closing)return;
 const id=++motionId;const end=atEnd===true||currentIndex()>=(single?pages.length-1:pages.length-2);closing=true;busy=true;hidePanels();
 // Cancel any unfinished turn, restoring the last committed spread.
 cleanMotion();render(!resuming);lockNavigation();setZoom(1);
 if(!reader.hidden&&!reduced){
   if(!single){
     const cover={src:end?manifest.contracapa:manifest.capa,label:end?'Contracapa':'Capa'};
     await ready(cover);if(id!==motionId)return;
     flip.className='flip '+(end?'forward':'backward')+' hard-cover';
     assign(frontFlip,faces()[end?1:0]);assign(backFlip,cover);
     flip.hidden=false;book.classList.add(end?'end-closing':'cover-closing');void flip.offsetWidth;flip.classList.add('turn');
   }else{book.classList.add(end?'single-end-closing':'single-closing');}
   await wait(690);if(id!==motionId)return;
 }
 reader.hidden=true;cleanMotion();reading=false;closing=false;resuming=false;busy=false;unlockNavigation();
 exhibit.hidden=false;document.body.classList.remove('reading');updateResume();scale=1;view(end?'back':'front');$('open').focus({preventScroll:true});
}
function savedIndex(){const saved=store.get('page-v07'),old=Number(store.get('page'));const n=saved===null?(old>=4?old+4:old):Number(saved);return Number.isFinite(n)?Math.max(0,Math.min(pages.length-1,Math.floor(n))):0}
function updateResume(){const saved=savedIndex();$('open').textContent=saved>0?'Continuar leitura':'Abrir o livro';$('resume').hidden=saved<=0;}
function setZoom(v){zoom=Math.max(1,Math.min(matchMedia('(max-width:700px), (max-height:500px) and (pointer:coarse)').matches?4:2.5,v));book.style.zoom=zoom;readerViewport.classList.toggle('can-pan',zoom>1.001);$('resetZoom').textContent=`${Math.round(zoom*100)}%`;$('minus').disabled=zoom<=1;$('plus').disabled=zoom>=(matchMedia('(max-width:700px), (max-height:500px) and (pointer:coarse)').matches?4:2.5);$('viewport').style.justifyContent=zoom>1?'safe center':'center';$('viewport').style.alignItems=zoom>1?'safe center':'center';if(zoom===1){$('viewport').scrollLeft=0;$('viewport').scrollTop=0}}
$('minus').onclick=()=>setZoom(zoom-.25);$('plus').onclick=()=>setZoom(zoom+.25);$('resetZoom').onclick=()=>setZoom(1);$('open').onclick=()=>openAt(savedIndex());$('resume').onclick=()=>openAt(0);$('close').onclick=$('closeToolbar').onclick=closeBook;
$('layout').onclick=()=>{if(busy)return;const i=currentIndex();single=!single;step=stepForIndex(i);applyLayout();render()};
async function animateTo(dest,id,duration=690,save=true){
 const old=faces(),target=faces(dest),dir=dest>step?1:-1;
 await Promise.all(target.map(ready));if(id!==motionId||!reading)return false;
 if(save||dest===resumeTarget)playPaper();
 if(!reduced){
   flip.className='flip '+(dir>0?'forward':'backward');
   if(single){assign(frontFlip,old[0]);assign(backFlip,target[0]);assign(right,target[0])}
   else if(dir>0){assign(frontFlip,old[1]);assign(backFlip,target[0]);assign(right,target[1])}
   else{assign(frontFlip,old[0]);assign(backFlip,target[1]);assign(left,target[0])}
   flip.style.setProperty('--turn-time',duration+'ms');flip.hidden=false;void flip.offsetWidth;flip.classList.add('turn');
   await wait(duration+12);if(id!==motionId||!reading)return false;
 }
 step=dest;flip.hidden=true;flip.className='flip';flip.style.removeProperty('--turn-time');render(save);return true;
}
async function turn(dir){if(!reading||busy)return;const dest=step+dir;if(dest<0||dest>maxStep())return;const id=++motionId;busy=true;lockNavigation();if(!await animateTo(dest,id))return;busy=false;unlockNavigation();render()}
$('prev').onclick=()=>turn(-1);$('next').onclick=()=>turn(1);
function pageTap(el,x){
 if(!reading||busy||zoom>1.001)return;
 const i=currentIndex(),r=el.getBoundingClientRect(),fraction=(x-r.left)/r.width;
 if(i===0&&(!single?el.id==='left':fraction<.5)){closeBook(false);return;}
 if(single&&i===0){turn(1);return;}
 if(!single&&i>=pages.length-2){if(el.id==='left')turn(-1);else closeBook(true);return;}
 if(single&&i>=pages.length-2){if(fraction<.5)turn(-1);else if(i===pages.length-1)closeBook(true);else turn(1);return;}
 if(el.id==='left'||(single&&fraction<.25))turn(-1);else turn(1);
}
function mousePageTap(e){if(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents)return;pageTap(e.currentTarget,e.clientX)}
$('left').onclick=$('right').onclick=mousePageTap;$('progress').oninput=e=>{if(busy)return;step=Number(e.target.value);render()};
function showPanel(id){previousFocus=document.activeElement;$('toc').hidden=id!=='toc';$('textPanel').hidden=id!=='textPanel';$('overlay').hidden=false;$('tocBtn').setAttribute('aria-expanded',String(id==='toc'));$('accessible').setAttribute('aria-expanded',String(id==='textPanel'));$(id).querySelector('button').focus()}
function hidePanels(){const open=!$('overlay').hidden;$('toc').hidden=$('textPanel').hidden=$('overlay').hidden=true;$('tocBtn').setAttribute('aria-expanded','false');$('accessible').setAttribute('aria-expanded','false');if(open)previousFocus?.focus({preventScroll:true})}
$('tocBtn').onclick=()=>showPanel('toc');$('accessible').onclick=()=>showPanel('textPanel');$('tocClose').onclick=$('textClose').onclick=$('overlay').onclick=hidePanels;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notice('Tela cheia indisponível neste navegador.')}};function notice(msg){$('notice').textContent=msg;setTimeout(()=>{$('notice').textContent=''},3000)}
document.addEventListener('keydown',e=>{if($('artDialog').open)return;if(e.key==='Escape'){if(!$('overlay').hidden)hidePanels();else if(reading)closeBook();return}if(!$('overlay').hidden){if(e.key==='Tab'){const p=$('toc').hidden?$('textPanel'):$('toc'),els=[...p.querySelectorAll('button')];if(e.shiftKey&&document.activeElement===els[0]){e.preventDefault();els.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();els[0].focus()}}return}if(!reading||['INPUT','A'].includes(e.target.tagName))return;if(e.key==='ArrowRight'){e.preventDefault();turn(1)}if(e.key==='ArrowLeft'){e.preventDefault();turn(-1)}});
// A touch gesture is consumed here so that a pinch never triggers a page turn or close.
function installTouchZoom(el,getZoom,applyZoom,tap,swipeFn){let g=null;const pt=t=>({x:t.clientX,y:t.clientY});el.addEventListener('touchstart',e=>{e.preventDefault();if(e.touches.length===1&&!g){const a=pt(e.touches[0]);g={start:a,last:a,target:e.target,multi:false,moved:false}}else if(e.touches.length>=2){const a=pt(e.touches[0]),b=pt(e.touches[1]);g={...(g||{}),multi:true,moved:true,pinch:Math.max(1,distance(a,b)),zoom:getZoom(),last:midpoint(a,b)}}},{passive:false});el.addEventListener('touchmove',e=>{if(!g)return;e.preventDefault();if(e.touches.length>=2){const a=pt(e.touches[0]),b=pt(e.touches[1]),c=midpoint(a,b);applyZoom(g.zoom*distance(a,b)/g.pinch,c.x,c.y);el.scrollLeft+=g.last.x-c.x;el.scrollTop+=g.last.y-c.y;g.last=c;return}if(g.multi||!e.touches.length)return;const a=pt(e.touches[0]);if(distance(a,g.start)>8)g.moved=true;if(getZoom()>1){el.scrollLeft+=g.last.x-a.x;el.scrollTop+=g.last.y-a.y}g.last=a},{passive:false});el.addEventListener('touchend',e=>{e.preventDefault();if(e.touches.length||!g)return;const old=g;g=null;if(old.multi)return;const a=pt(e.changedTouches[0]),dx=a.x-old.start.x,dy=a.y-old.start.y;if(!old.moved&&distance(a,old.start)<=8){tap?.(old.target,a.x)}else if(getZoom()===1&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.3){swipeFn?.(dx<0?1:-1)}},{passive:false});el.addEventListener('touchcancel',()=>g=null)}
const readerViewport=$('viewport');
function anchoredZoom(el,getZoom,setter,value,x,y){const old=getZoom(),r=el.getBoundingClientRect(),px=x-r.left,py=y-r.top,ox=el.scrollLeft,oy=el.scrollTop,oldW=el.scrollWidth,oldH=el.scrollHeight;setter(value);const ratio=getZoom()/old;if(ratio===1)return;el.scrollLeft=(ox+px-(oldW===el.clientWidth?Math.max(0,(oldW-el.firstElementChild.getBoundingClientRect().width/ratio)/2):0))*ratio-px;el.scrollTop=(oy+py-(oldH===el.clientHeight?Math.max(0,(oldH-el.firstElementChild.getBoundingClientRect().height/ratio)/2):0))*ratio-py;}
const readerZoomAt=(v,x,y)=>anchoredZoom(readerViewport,()=>zoom,setZoom,v,x,y);
readerViewport.addEventListener('wheel',e=>{e.preventDefault();readerZoomAt(zoom*Math.exp(-e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?readerViewport.clientHeight:1)*.0015),e.clientX,e.clientY)},{passive:false});
installTouchZoom(readerViewport,()=>zoom,readerZoomAt,(target,x)=>{const el=target.closest('.page');if(el)pageTap(el,x)},dir=>turn(dir));
// Mouse/pen panning: a short click still turns a page, a drag only moves the enlarged content.
function installMousePan(el,getZoom){
 let g=null,suppress=false;
 const update=()=>el.classList.toggle('can-pan',getZoom()>1.001);
 el.addEventListener('pointerdown',e=>{suppress=false;if(e.pointerType==='touch'||e.button!==0||getZoom()<=1.001)return;g={id:e.pointerId,x:e.clientX,y:e.clientY,sx:el.scrollLeft,sy:el.scrollTop,moved:false};});
 window.addEventListener('pointermove',e=>{if(!g||g.id!==e.pointerId)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.moved&&Math.hypot(dx,dy)<6)return;if(!g.moved){g.moved=true;el.setPointerCapture(e.pointerId);el.classList.add('is-panning');}el.scrollLeft=g.sx-dx;el.scrollTop=g.sy-dy;e.preventDefault();},{passive:false});
 const end=e=>{if(!g||g.id!==e.pointerId)return;suppress=g.moved;g=null;el.classList.remove('is-panning');if(suppress)setTimeout(()=>suppress=false,350);};
 window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);el.addEventListener('lostpointercapture',end);
 el.addEventListener('click',e=>{if(suppress){suppress=false;e.preventDefault();e.stopImmediatePropagation();}},true);
 el.addEventListener('dragstart',e=>e.preventDefault());update();return update;
}
const updateReaderPan=installMousePan(readerViewport,()=>zoom);

function zoomModel(value){scale=clamp(value,.65,2.5);clampPan();rotate()}
$('zoomOut3d').onclick=()=>zoomModel(scale-.2);$('zoomIn3d').onclick=()=>zoomModel(scale+.2);$('zoomReset3d').onclick=()=>zoomModel(1);
const artDialog=$('artDialog'), artImage=$('artImage'), artViewport=$('artViewport');
function fitArt(){if(!artDialog.open||!artImage.naturalWidth)return;const ratio=artImage.naturalWidth/artImage.naturalHeight;const w=Math.min(Math.max(1,artViewport.clientWidth-24),Math.max(1,artViewport.clientHeight-24)*ratio);artImage.style.width=Math.round(w*artZoom)+'px';$('artReset').textContent=Math.round(artZoom*100)+'%';$('artMinus').disabled=artZoom<=1;$('artPlus').disabled=artZoom>=4;}
function setArtZoom(value){artZoom=Math.max(1,Math.min(4,value));artViewport.classList.toggle('can-pan',artZoom>1.001);fitArt();if(artZoom===1){artViewport.scrollLeft=0;artViewport.scrollTop=0;}}
function showArt(name){artView=name;artZoom=1;artViewport.classList.remove('can-pan');artImage.alt={front:'Capa original',back:'Contracapa original',spine:'Lombada original'}[name];artImage.src=manifest[{front:'capa',back:'contracapa',spine:'lombada'}[name]];document.querySelectorAll('[data-art]').forEach(b=>b.classList.toggle('selected',b.dataset.art===name));fitArt();artViewport.scrollTo(0,0)}
function facingView(){const a=((ry%360)+360)%360;return a>135&&a<225?'back':a>=45&&a<=135?'spine':'front'}
$('inspect').onclick=()=>{artDialog.showModal();showArt(facingView());$('artClose').focus()};
artImage.onload=fitArt;document.querySelectorAll('[data-art]').forEach(b=>b.onclick=()=>showArt(b.dataset.art));$('artMinus').onclick=()=>setArtZoom(artZoom-.25);$('artPlus').onclick=()=>setArtZoom(artZoom+.25);$('artReset').onclick=()=>setArtZoom(1);$('artClose').onclick=()=>artDialog.close();artDialog.addEventListener('close',()=>$('inspect').focus());window.addEventListener('resize',fitArt);const artZoomAt=(v,x,y)=>anchoredZoom(artViewport,()=>artZoom,setArtZoom,v,x,y);artViewport.addEventListener('wheel',e=>{e.preventDefault();artZoomAt(artZoom*Math.exp(-e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?artViewport.clientHeight:1)*.0015),e.clientX,e.clientY)},{passive:false});installTouchZoom(artViewport,()=>artZoom,artZoomAt);installMousePan(artViewport,()=>artZoom);
async function init(){try{manifest=window.LACOS_MANIFEST;if(!manifest)throw Error('manifest');const guard=(src,label)=>({src,label});pages=[guard(manifest.guardas[0],'Guarda inicial esquerda'),guard(manifest.guardas[1],'Guarda inicial direita'),...manifest.paginas.map(p=>({src:p.arquivo,num:p.paginaPDF,label:`Página ${p.paginaPDF} do livro`,text:p.texto,blank:!!p.emBranco})),guard(manifest.guardas[0],'Guarda final esquerda'),guard(manifest.guardas[1],'Guarda final direita')];const blank={src:'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%221200%22 height=%221800%22%3E%3Crect width=%221200%22 height=%221800%22 fill=%22%23fce5ea%22/%3E%3C/svg%3E',label:'Folha de ajuste editorial, sem numeração',blank:true};const pair=(a,b)=>({index:a??b,indices:[a,b].filter(i=>i!==null),faces:[a===null?blank:pages[a],b===null?blank:pages[b]]});doubleSpreads=[pair(0,1),pair(null,2)];for(let i=3;i<=manifest.totalPaginasPDF;i+=2)doubleSpreads.push(pair(i,i+1<=manifest.totalPaginasPDF?i+1:null));doubleSpreads.push(pair(pages.length-2,pages.length-1));singleSpreads=[];for(let i=0;i<pages.length;i++){if(i===11){singleSpreads.push({index:11,indices:[11,12],faces:[{src:'texturas/abertura-panoramica.webp',num:11,endNum:12,label:'Abertura panorâmica do Capítulo I',panorama:true}]});i++;}else singleSpreads.push({index:i,indices:[i],faces:[pages[i]]});}for(const c of [{titulo:'Guardas iniciais',paginaPDF:0},...manifest.capitulos,{titulo:'Ilustrações de encerramento',paginaPDF:manifest.totalPaginasPDF-1},{titulo:'Guardas finais',paginaPDF:manifest.totalPaginasPDF+1}]){const button=document.createElement('button');button.append(document.createTextNode(c.titulo));const label=document.createElement('span');label.textContent=c.paginaPDF>0&&c.paginaPDF<=manifest.totalPaginasPDF?c.paginaPDF:'✧';button.append(label);button.onclick=()=>{if(busy)return;let i=c.paginaPDF===manifest.totalPaginasPDF+1?pages.length-2:c.paginaPDF;hidePanels();if(!reading)openAt(i);else{step=stepForIndex(i);render()}};$('chapters').append(button)}updateResume();rotate();preload(pages[0]);preload(pages[1]);preload({src:manifest.capa});$('open').disabled=false}catch(e){$('open').disabled=true;notice('Não foi possível carregar o livro. Verifique se todos os arquivos foram extraídos.');console.error(e)}}$('open').disabled=true;init();
