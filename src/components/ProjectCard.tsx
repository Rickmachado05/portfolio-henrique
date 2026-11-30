import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icons";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index?: number }) {
  const mind = project.slug === "mind-about-me";
  const authorial = project.collection === "authorial";
  return (
    <Link href={`/projetos/${project.slug}`} className={`project-card archive-card archive-card-${project.collection}`} aria-label={`Conhecer o projeto ${project.title}`}>
      <div className={`card-art archive-art${mind ? " archive-mind" : ""}`}>
        {mind ? <div className="archive-mind-poster">
          <span>ANIMAÇÃO · EDUCAÇÃO</span>
          <div className="archive-mind-logo"><Image src={project.image} alt="Logotipo original do Mind About Me, com coração, cérebro e flores" fill sizes="(max-width: 600px) 70vw, 280px"/></div>
          <span>PROJETO SOCIAL · SENAC</span>
        </div> : <Image src={project.image} alt={project.conceptArtAlt || `Capa do projeto ${project.title}`} fill sizes={authorial ? "(max-width: 600px) 90vw, (max-width: 950px) 45vw, 360px" : "(max-width: 700px) 90vw, 560px"} style={{ objectPosition: authorial ? "center" : project.imageFocus || "center" }} />}
      </div>
      <div className="card-copy archive-card-copy">
        <div className="card-topline"><span>{String((index ?? 0) + 1).padStart(2, "0")} / {project.category.toUpperCase()}</span><span>{project.status}</span></div>
        <h3>{project.shortName}</h3>
        <p>{project.summary}</p>
        <div className="archive-card-bottom"><div className="micro-tags">{project.stack.slice(0, 3).map(s => <span key={s}>{s}</span>)}</div><span className="button button-quiet archive-card-action">Explorar projeto <Icon name="arrow" size={15}/></span></div>
      </div>
    </Link>
  );
}
