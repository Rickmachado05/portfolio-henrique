"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { projectBySlug } from "@/data/projects";
import { Icon } from "./Icons";

const works = [
  { slug: "impeto-rpg", label: "Game design · RPG de mesa", color: "#c3a0ee" },
  { slug: "lacos-de-esperanca", label: "Literatura · Fantasia", color: "#edc39f" },
  { slug: "mind-about-me", label: "Audiovisual · Educação", color: "#9fd5cb" },
].map(work => ({ ...work, project: projectBySlug(work.slug)! }));

const wrap = (index: number) => (index + works.length) % works.length;

export function CreativeLibrary() {
  const [active, setActive] = useState(1);
  const gesture = useRef<{ x: number; y: number; id: number } | null>(null);
  const lastSwipe = useRef(-Infinity);
  const work = works[active];
  const move = (step: number) => setActive(index => wrap(index + step));
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActive(event.key === "Home" ? 0 : works.length - 1);
    }
  }
  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    gesture.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
  }
  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    gesture.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      lastSwipe.current = performance.now();
      move(dx < 0 ? 1 : -1);
    }
  }
  return (
    <div className="author-library" role="region" aria-roledescription="carrossel" aria-label="Biblioteca de obras autorais" onKeyDown={onKeyDown} style={{ "--work-accent": work.color } as CSSProperties}>
      <div className="author-ambient" aria-hidden="true"/>
      <div className="author-stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => { gesture.current = null; }}>
        <div className="author-ground" aria-hidden="true"/>
        {works.map((item, index) => {
          const position = index === active ? "center" : index === wrap(active - 1) ? "left" : "right";
          return <button key={item.slug} className={`author-cover author-cover-${position}${item.slug === "impeto-rpg" ? " author-cover-impeto" : ""}`} type="button" aria-pressed={index === active} aria-label={`Selecionar ${item.project.shortName}`} aria-controls="author-details" onClick={() => { if (performance.now() - lastSwipe.current > 450) setActive(index); }}>
            <span className={`author-cover-face ${item.slug === "mind-about-me" ? "author-mind-poster" : ""}`}>
              {item.slug === "mind-about-me" ? <>
                <span className="author-poster-kicker">UM PROJETO EDUCATIVO</span>
                <span className="author-poster-logo"><Image src={item.project.image} alt="Logotipo original do Mind About Me" fill sizes="(max-width: 760px) 42vw, 320px" draggable={false}/></span>
                <span className="author-poster-footer">ANIMAÇÃO &amp; SAÚDE MENTAL<br/><span>✦</span></span>
              </> : <Image src={item.project.image} alt="" fill sizes="(max-width: 760px) 43vw, 340px" draggable={false}/>}
            </span>
          </button>;
        })}
      </div>
      <div className="author-controls">
        <button type="button" className="author-arrow author-prev" aria-label="Obra anterior" onClick={() => move(-1)}><Icon name="chevron" size={24}/></button>
        <div className="author-selection">
          <div className="author-index"><span>OBRA {String(active+1).padStart(2,"0")} / {String(works.length).padStart(2,"0")}</span><span>·</span><span>{work.label}</span></div>
          <div className="author-dots" role="group" aria-label="Escolher obra">{works.map((item, i) => <button type="button" key={item.slug} aria-label={`Selecionar ${item.project.shortName}`} aria-pressed={active === i} onClick={() => setActive(i)}><span/></button>)}</div>
        </div>
        <button type="button" className="author-arrow" aria-label="Próxima obra" onClick={() => move(1)}><Icon name="chevron" size={24}/></button>
      </div>
      <div className="author-details" id="author-details" key={work.slug}>
        <h3>{work.project.shortName}</h3>
        <p>{work.project.summary}</p>
        <div className="author-library-actions">
          <Link href={`/projetos/${work.slug}`} className="button author-open">Conhecer obra <Icon name="arrow" size={18}/></Link>
          {work.project.reader && <a href={work.project.reader} className="button button-quiet author-read"><Icon name="book" size={18}/> {work.slug === "impeto-rpg" ? "Ler o livro" : "Ler o livro em 3D"}</a>}
        </div>
      </div>
      <span className="featured-sr-only" role="status">{work.project.shortName} selecionado</span>
    </div>
  );
}
