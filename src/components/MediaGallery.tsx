"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectMedia } from "@/data/projects";

export function MediaGallery({ items }: { items: ProjectMedia[] }) {
  const [selected, setSelected] = useState(0);
  const item = items[selected];
  if (!item) return null;
  return <div className="case-gallery">
    <div className={`gallery-stage ${item.type === "image" && /capa|ficha/.test(item.src) ? "gallery-stage-portrait" : ""}`}>
      {item.type === "image" ? <Image src={item.src} alt={item.alt} fill sizes="(max-width: 800px) 100vw, 920px" style={{ objectFit: "contain" }} priority={selected === 0} /> :
        <video key={item.src} src={item.src} poster={item.poster} controls playsInline preload="metadata" aria-label={item.caption}>Seu navegador não suporta vídeo em MP4.</video>}
    </div>
    <div className="gallery-bottom"><p>{item.caption}</p><span>{String(selected + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span></div>
    {items.length > 1 && <div className="gallery-thumbs" aria-label="Mídias do projeto">
      {items.map((m, i) => <button key={`${m.src}-${i}`} type="button" className={`gallery-thumb ${selected === i ? "gallery-thumb-active" : ""}`} onClick={() => setSelected(i)} aria-pressed={selected === i} aria-label={`Exibir mídia ${i + 1}: ${m.caption}`}>
          <Image src={m.type === "video" ? m.poster : m.src} alt="" fill sizes="100px" />
          {m.type === "video" && <span className="thumb-video" aria-hidden="true">▶</span>}
        </button>)}
    </div>}
  </div>;
}
