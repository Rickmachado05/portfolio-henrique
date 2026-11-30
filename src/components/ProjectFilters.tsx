"use client";

import { useState } from "react";
import { projects, type ProjectCollection, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { Icon, type IconName } from "./Icons";

const options: ("Todos" | ProjectCategory)[] = ["Todos", "Software", "Jogos & RPG", "Literatura", "Educação"];
const groups: { id: ProjectCollection; title: string; icon: IconName }[] = [
  { id: "technology", title: "Desenvolvimento e tecnologia", icon: "code" },
  { id: "authorial", title: "Obras autorais", icon: "book" },
];

export function ProjectFilters() {
  const [filter, setFilter] = useState<(typeof options)[number]>("Todos");
  const visible = filter === "Todos" ? projects : projects.filter(project => project.category === filter);
  return <>
    <div className="archive-toolbar">
      <div className="filter-bar archive-filters" role="group" aria-label="Filtrar projetos">
        {options.map(option => <button type="button" key={option} className={`button archive-filter ${filter === option ? "button-primary" : "button-quiet"}`} aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>)}
      </div>
      <p className="archive-count" role="status" aria-live="polite">{String(visible.length).padStart(2, "0")} {visible.length === 1 ? "projeto encontrado" : "projetos encontrados"}</p>
    </div>
    {groups.map(group => {
      const entries = visible.filter(project => project.collection === group.id);
      if (!entries.length) return null;
      return <section className={`archive-group archive-${group.id}`} aria-labelledby={`archive-${group.id}`} key={group.id}>
        <div className="archive-group-heading">
          <Icon name={group.icon} size={23}/><h2 id={`archive-${group.id}`}>{group.title}</h2><span className="archive-group-count">{String(entries.length).padStart(2,"0")}</span>
        </div>
        <div className="archive-grid">
          {entries.map(project => <ProjectCard project={project} key={project.slug} index={projects.indexOf(project)}/>)}
        </div>
      </section>;
    })}
    {!visible.length && <p className="archive-empty">Ainda não há projetos nesta categoria.</p>}
  </>;
}
