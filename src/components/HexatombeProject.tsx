import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icons";
import { MediaGallery } from "./MediaGallery";
import type { Project } from "@/data/projects";

// Estudo de caso do gerador de fichas no padrão visual aprovado.
export function HexatombeProject({ project, nextProject }: { project: Project; nextProject: Project }) {
  const gallery = project.media;
  return <main id="conteudo" className="case-page portal-case hexatombe-case">
    <div className="content-wrap">
      <Link className="button button-quiet case-back" href="/projetos"><Icon name="arrow" size={16}/> Todos os projetos</Link>
      <section className="portal-case-hero" aria-labelledby="hexatombe-title">
        <div className="portal-case-art"><Image src={project.image} alt={project.conceptArtAlt || project.title} fill priority sizes="(max-width: 800px) 100vw, 1190px"/><span className="featured-art-caption">ARTE CONCEITUAL</span></div>
        <div className="portal-case-copy">
          <span className="eyebrow"><span className="star-sigil">✦</span> PROJETO AUTORAL / 03</span>
          <h1 id="hexatombe-title">Hexatombe: Avatar</h1>
          <p className="portal-case-tagline">Personagens que ganham vida.</p>
          <p className="portal-case-summary">{project.summary}</p>
          <div className="portal-case-actions">
            <a className="button button-primary" href="#hexatombe-demonstracao"><Icon name="code" size={17}/> Ver demonstração</a>
            <a className="button button-quiet" href="#hexatombe-materiais">Materiais disponíveis <Icon name="arrow" size={16}/></a>
          </div>
        </div>
      </section>
      <section className="portal-case-section" id="hexatombe-demonstracao" aria-labelledby="hexatombe-demo-title">
        <div className="eyebrow"><span className="star-sigil">✦</span> POR DENTRO DO CRIADOR</div>
        <h2 id="hexatombe-demo-title">Da criação à <em>ficha.</em></h2>
        <div className="portal-demo-grid">
          <div className="portal-demo-media"><MediaGallery items={gallery}/></div>
          <aside className="portal-facts" aria-label="Informações do projeto">
            <div className="portal-fact"><h3>SITUAÇÃO</h3><p>{project.status}</p></div>
            <div className="portal-fact"><h3>MINHA PARTICIPAÇÃO</h3><p>{project.role}</p></div>
            <div className="portal-fact"><h3>TECNOLOGIAS & ÁREAS</h3><div className="about-chips">{project.stack.map(s => <span key={s}>{s}</span>)}</div></div>
          </aside>
        </div>
        <p className="portal-demo-note"><Icon name="spark" size={16}/><span>{project.note}</span></p>
      </section>
      <section className="portal-case-section portal-resources" id="hexatombe-materiais" aria-labelledby="hexatombe-resources-title">
        <div className="eyebrow"><span className="star-sigil">✦</span> ACESSO & MATERIAIS</div>
        <h2 id="hexatombe-resources-title">Crie seu <em>personagem.</em></h2>
        <p className="portal-section-description">Acesse o criador de fichas, explore o código-fonte ou conheça Morgana, uma personagem de exemplo. O PDF é destinado à leitura; o JSON pode ser importado no editor compatível.</p>
        <div className="portal-resource-grid">
          {project.links.map(link => {
            const isGithub = link.href.startsWith("https://github.com/");
            const isJson = link.href.endsWith(".json");
            const isPdf = link.href.endsWith(".pdf");
            const description = isGithub ? "GitHub · Repositório público" : isPdf ? "PDF · Ficha e técnicas de Morgana" : isJson ? "JSON · Ficha editável original" : "Vercel · Criador de fichas";
            return <a key={link.href} href={link.href} target={isJson ? undefined : "_blank"} rel={isJson ? undefined : "noopener noreferrer"} download={isJson ? "hexatombe_ficha_morgana.json" : undefined} className="portal-resource-card">
              <Icon name={isGithub ? "github" : isJson ? "code" : isPdf ? "book" : "external"} size={26}/>
              <div><strong>{link.label}</strong><span>{link.detail ?? description}</span></div>
              <Icon name={isJson ? "download" : "external"} size={20}/>
            </a>;
          })}
        </div>
      </section>
      <section className="portal-case-section" aria-labelledby="hexatombe-about-title">
        <div className="eyebrow"><span className="star-sigil">✦</span> SOBRE O PROJETO</div>
        <h2 id="hexatombe-about-title">Regras que se tornam <em>experiências.</em></h2>
        <p className="portal-section-description">{project.description}</p>
        <div className="portal-about-grid case-two-col">
          <div><h3>O que eu queria resolver</h3><ul>{project.objectives.map(o => <li key={o}>{o}</li>)}</ul></div>
          <div><h3>O que foi desenvolvido</h3><ul>{project.features.map(f => <li key={f}>{f}</li>)}</ul></div>
        </div>
      </section>
      <Link href={`/projetos/${nextProject.slug}`} className="next-case"><span>PRÓXIMO PROJETO</span><strong>{nextProject.shortName}</strong><Icon name="arrow" size={30}/></Link>
    </div>
  </main>;
}
