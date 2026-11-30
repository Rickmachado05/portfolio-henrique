import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icons";
import { MediaGallery } from "./MediaGallery";
import type { Project } from "@/data/projects";

// Abertura de produto (A), galeria e materiais (B). Os outros estudos de caso
// continuam usando seu layout atual até a aprovação de cada um.
export function PortalProject({ project, nextProject }: { project: Project; nextProject: Project }) {
  const videos = project.media.filter(m => m.type === "video");
  const gallery = [...[...videos].reverse(), ...project.media.filter(m => m.type === "image")];
  return <main id="conteudo" className="case-page portal-case">
    <div className="content-wrap">
      <Link className="button button-quiet case-back" href="/projetos"><Icon name="arrow" size={16}/> Todos os projetos</Link>
      <section className="portal-case-hero" aria-labelledby="portal-title">
        <div className="portal-case-art"><Image src={project.image} alt={project.conceptArtAlt || project.title} fill priority sizes="(max-width: 800px) 100vw, 1190px"/><span className="featured-art-caption">ARTE CONCEITUAL</span></div>
        <div className="portal-case-copy">
          <span className="eyebrow"><span className="star-sigil">✦</span> PROJETO AUTORAL / 01</span>
          <h1 id="portal-title">Portal do Mestre</h1>
          <p className="portal-case-tagline">O portal para infinitas histórias.</p>
          <p className="portal-case-summary">{project.summary}</p>
          <div className="portal-case-actions">
            <a className="button button-primary" href="#portal-demonstracao"><Icon name="play" size={17}/> Ver demonstração</a>
            <a className="button button-quiet" href="#portal-materiais">Materiais disponíveis <Icon name="arrow" size={16}/></a>
          </div>
        </div>
      </section>
      <section className="portal-case-section" id="portal-demonstracao" aria-labelledby="portal-demo-title">
        <div className="eyebrow"><span className="star-sigil">✦</span> POR DENTRO DA PLATAFORMA</div>
        <h2 id="portal-demo-title">Veja o projeto <em>em ação.</em></h2>
        <div className="portal-demo-grid">
          <div className="portal-demo-media"><MediaGallery items={gallery}/></div>
          <aside className="portal-facts" aria-label="Informações do projeto">
            <div className="portal-fact"><h3>SITUAÇÃO</h3><p>{project.status}</p></div>
            <div className="portal-fact"><h3>MINHA PARTICIPAÇÃO</h3><p>{project.role}</p></div>
            <div className="portal-fact"><h3>TECNOLOGIAS & ÁREAS</h3><div className="about-chips">{project.stack.map(s => <span key={s}>{s}</span>)}</div></div>
          </aside>
        </div>
        <p className="portal-demo-note"><Icon name="spark" size={16}/><span>Capturas e vídeos reais. O teste multiplayer mostra mestre e jogador no mesmo computador; não comprova desempenho em vários dispositivos ou estabilidade sob carga.</span></p>
      </section>
      <section className="portal-case-section portal-resources" id="portal-materiais" aria-labelledby="portal-resources-title">
        <div className="eyebrow"><span className="star-sigil">✦</span> ACESSO & MATERIAIS</div>
        <h2 id="portal-resources-title">Explore a <em>plataforma.</em></h2>
        <p className="portal-section-description">Acesse a versão web do Portal do Mestre ou explore o código-fonte no GitHub.</p>
        <div className="portal-resource-grid">
          {project.links.map(link => {
            const isGithub = new URL(link.href).hostname === "github.com";
            return <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="portal-resource-card">
              <Icon name={isGithub ? "github" : "external"} size={26}/>
              <div><strong>{link.label}</strong><span>{link.detail ?? (isGithub ? "GitHub · Repositório público" : "Vercel · Versão web")}</span></div>
              <Icon name="external" size={20}/>
            </a>;
          })}
        </div>
      </section>
      <section className="portal-case-section" aria-labelledby="portal-about-title">
        <div className="eyebrow"><span className="star-sigil">✦</span> SOBRE O PROJETO</div>
        <h2 id="portal-about-title">Da ideia à <em>mesa de RPG.</em></h2>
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
