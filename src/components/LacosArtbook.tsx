"use client";
import { useEffect, useRef, useState } from "react";
import { lacosArt } from "@/data/lacosArt";
import { Icon } from "./Icons";
const base = "/lacos-de-esperanca/artbook/";
const categories = ["Todas", "Personagens", "Cenários", "Objetos", "Evoluções"] as const;
type Art = typeof lacosArt[number];
export function LacosArtbook() {
  const [category,setCategory] = useState<typeof categories[number]>("Todas");
  const [spoilers,setSpoilers] = useState(false);
  const [active,setActive] = useState<Art|null>(null);
  const [zoom,setZoom] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLButtonElement|null>(null);
  const drag = useRef<{x:number;y:number;left:number;top:number}|null>(null);
  const visible = lacosArt.filter(a => (spoilers || !a.spoiler) && (category === "Todas" || a.category === category));
  const adjust = (step: number) => setZoom(z=>Math.min(4,Math.max(1,Math.round((z+step)*100)/100)));
  function open(item: Art, trigger: HTMLButtonElement) {returnFocus.current=trigger;setZoom(1);setActive(item);}
  function close() {dialog.current?.close();setActive(null);returnFocus.current?.focus();}
  function move(step:number) {if(!active || !visible.length) return;const i=visible.findIndex(a=>a.id===active.id);setActive(visible[(i+step+visible.length)%visible.length]);setZoom(1);}
  useEffect(()=>{if(active && dialog.current && !dialog.current.open)dialog.current.showModal();},[active]);
  useEffect(()=>{if(viewport.current){viewport.current.scrollTop=0;viewport.current.scrollLeft=0;}},[active]);
  useEffect(()=>{const el=viewport.current;if(!el)return;const wheel=(e:WheelEvent)=>{if(!e.ctrlKey)return;e.preventDefault();setZoom(z=>Math.min(4,Math.max(1,z*(e.deltaY>0?.90:1.1))));};el.addEventListener('wheel',wheel,{passive:false});return()=>el.removeEventListener('wheel',wheel);},[active]);
  return <section className="lacos-artbook" aria-labelledby="lacos-art-title"><span className="eyebrow">ARTBOOK DIGITAL</span><h2 id="lacos-art-title">Por dentro <em>da criação.</em></h2><p>Conheça as pranchas conceituais da obra: personagens, cenários, objetos e estudos de evolução. Selecione uma arte para explorar os detalhes em alta resolução.</p><div className="lacos-art-warning"><span><strong>Atenção aos spoilers.</strong> As evoluções e alguns cenários e objetos revelam acontecimentos dos capítulos posteriores.</span><label><input type="checkbox" checked={spoilers} onChange={e=>{setSpoilers(e.target.checked);if(!e.target.checked && category==="Evoluções")setCategory("Todas");}}/> Mostrar artes com spoilers</label></div>
    <div className="lacos-filter" role="group" aria-label="Filtrar pranchas">{categories.map(c=><button key={c} type="button" aria-pressed={category===c} disabled={c==="Evoluções"&&!spoilers} onClick={()=>setCategory(c)}>{c}</button>)}<span aria-live="polite">{visible.length} pranchas</span></div>
    {visible.length===0&&<p>As pranchas desta categoria contêm spoilers. Autorize a exibição para explorá-las.</p>}
    <div className="lacos-art-grid">{visible.map(a=><button className="lacos-art-card" type="button" key={a.id} onClick={e=>open(a,e.currentTarget)}><img src={`${base}${a.id}-thumb.webp`} alt={`Prancha conceitual de ${a.title}`} loading="lazy" width={600} height={400}/><span className="lacos-art-caption"><span><strong>{a.title}</strong><small>{a.detail}</small></span><span aria-hidden="true">↗</span></span></button>)}</div>
    <dialog className="lacos-art-dialog" ref={dialog} onCancel={e=>{e.preventDefault();close();}} onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1);}}} aria-label={active?`Prancha de ${active.title}`:"Prancha conceitual"} onClick={e=>{if(e.target===e.currentTarget)close();}}>
      {active&&<><div className="lacos-dialog-bar"><div><strong>{active.title}</strong><small>{active.detail}</small></div><div className="lacos-dialog-tools"><button type="button" aria-label="Prancha anterior" onClick={()=>move(-1)}>‹</button><button type="button" aria-label="Próxima prancha" onClick={()=>move(1)}>›</button><button type="button" aria-label="Diminuir zoom" onClick={()=>adjust(-.25)}>−</button><button type="button" aria-label="Restaurar zoom" onClick={()=>setZoom(1)}>{Math.round(zoom*100)}%</button><button type="button" aria-label="Aumentar zoom" onClick={()=>adjust(.25)}>+</button><a href={`${base}${active.id}.webp`} target="_blank" rel="noreferrer" aria-label="Abrir imagem em resolução integral">↗</a><button autoFocus type="button" aria-label="Fechar prancha" onClick={close}><Icon name="close"/></button></div></div><div className="lacos-art-viewport" ref={viewport} style={{cursor:zoom>1?"grab":"default"}} onPointerDown={e=>{if(e.pointerType!=="mouse"||e.button!==0||zoom<=1)return;const el=e.currentTarget;drag.current={x:e.clientX,y:e.clientY,left:el.scrollLeft,top:el.scrollTop};el.setPointerCapture(e.pointerId);e.preventDefault();}} onPointerMove={e=>{if(!drag.current)return;const el=e.currentTarget;el.scrollLeft=drag.current.left+drag.current.x-e.clientX;el.scrollTop=drag.current.top+drag.current.y-e.clientY;}} onPointerUp={()=>{drag.current=null;}} onPointerCancel={()=>{drag.current=null;}} onLostPointerCapture={()=>{drag.current=null;}}><img src={`${base}${active.id}.webp`} alt={`${active.title} — ${active.detail}`} draggable={false} style={{width:`${zoom*100}%`,maxWidth:"none"}}/></div><div className="lacos-dialog-hint">Use + e − para ampliar; arraste a imagem ampliada para ver detalhes. Ctrl + roda também aproxima.</div></>}
    </dialog>
  </section>;
}
