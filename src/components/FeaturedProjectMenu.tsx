"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { Icon } from "./Icons";

const accents: Record<string, string> = {
  "portal-do-mestre": "#e8c48f",
  "gestao-rural": "#abd394",
  "hexatombe-avatar": "#8fcde8",
  "arcana-survivor": "#caa4f3",
};

export function FeaturedProjectMenu({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const project = projects[active];
  if (!project) return null;

  return (
    <div className="featured-menu" style={{ "--project-accent": accents[project.slug] || "#e8c48f", "--featured-image": `url("${project.image}")`, "--featured-focus": project.imageFocus || "center" } as CSSProperties}>
      <div className="featured-ambient" key={`ambient-${project.slug}`} aria-hidden="true"/>
      <div className="featured-menu-nav">
        <div className="featured-menu-label"><span>SELECIONE UM PROJETO</span><span>{String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span></div>
        <div className="featured-menu-options" role="group" aria-label="Selecionar projeto em destaque">
          {projects.map((item, index) => (
            <button key={item.slug} type="button" className="featured-choice" aria-pressed={active === index} aria-controls="featured-project-panel" onClick={() => setActive(index)}>
              <span className="featured-choice-num">{String(index + 1).padStart(2, "0")}</span>
              <span className="featured-choice-label"><small>{item.category}</small><strong>{item.shortName}</strong></span>
              <Icon name="chevron" size={19}/>
            </button>
          ))}
        </div>
        <p className="featured-menu-hint">Cada projeto, um novo universo.</p>
      </div>
      <div id="featured-project-panel" className="featured-panel" aria-label={`Projeto selecionado: ${project.shortName}`}>
        <div key={project.slug} className="featured-panel-content">
          <div className="featured-art">
            <Image src={project.image} alt={project.conceptArtAlt || `Prévia do projeto ${project.shortName}`} fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 68vw, 960px" className="featured-art-image" />
            <span className="featured-art-caption">{project.conceptArtAlt ? "ARTE CONCEITUAL" : "PRÉVIA DO PROJETO"}</span>
          </div>
          <div className="featured-info">
            <div className="featured-info-copy">
              <div className="featured-meta"><span>{project.kicker}</span><span>{project.status}</span></div>
              <h3>{project.shortName}</h3>
              <p>{project.summary}</p>
              <div className="micro-tags">{project.stack.slice(0,4).map(tech => <span key={tech}>{tech}</span>)}</div>
            </div>
            <Link className="featured-open button" href={`/projetos/${project.slug}`}>Conhecer projeto <Icon name="arrow" size={18}/></Link>
          </div>
        </div>
      </div>
      <span className="featured-sr-only" role="status">{project.shortName} selecionado</span>
    </div>
  );
}
