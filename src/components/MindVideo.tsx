"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "./Icons";

// O player externo só é carregado quando o visitante decide assistir.
export function MindVideo() {
  const [playing, setPlaying] = useState(false);
  return <div className="mind-player">
    {playing ? <iframe src="https://www.youtube-nocookie.com/embed/uEorPi4HPjQ?autoplay=1" title="Mind About Me — animação original" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /> :
      <button type="button" className="mind-play-preview" onClick={() => setPlaying(true)} aria-label="Reproduzir animação Mind About Me no YouTube">
        <Image src="/images/mind-poster.jpg" fill sizes="(max-width: 850px) 100vw, 800px" alt=""/>
        <span className="mind-play-icon"><Icon name="play" size={28}/></span>
        <span className="mind-play-label">Assistir à animação</span>
      </button>}
  </div>;
}
