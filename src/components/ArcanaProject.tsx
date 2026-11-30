import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icons";
import { MediaGallery } from "./MediaGallery";
import type { Project } from "@/data/projects";

// Protótipo de jogo no padrão visual dos estudos de caso.
export function ArcanaProject({ project, nextProject }: { project: Project; nextProject: Project }) {
  const gallery = project.media;
  return <main id="conteudo" className="case-page portal-case arcana-case">
    <div className="content-wrap">
      <Link className="button button-quiet case-back" href="/projetos"><Icon name="arrow" size={16}/> Todos os projetos</Link>
      <section className="portal-case-hero" aria-labelledby="arcana-title">
        <div className="portal-case-art"><Image src={project.image} alt={project.conceptArtAlt || project.title} fill priority sizes="(max-width: 800px) 100vw, 1190px"/><span className="featured-art-caption">ARTE CONCEITUAL</span></div>
        <div className="portal-case-copy">
          <span className="eyebrow"><span className="star-sigil">✦</span> JOGO INDEPENDENTE / 04</span>
          <h1 id="arcana-title">{project.title}</h1>
          <p className="portal-case-tagline">Um pequeno mundo de possibilidades.</p>
          <p className="portal-case-summary">{project.summary}</p>
          <div className="portal-case-actions">
            <a className="button button-primary" href="#arcana-demonstracao"><Icon name="play" size={17}/> Ver gameplay</a>
            <a className="button button-quiet" href="#arcana-materiais">Baixar demo 0.1 <Icon name="arrow" size={16}/></a>
          </div>
        </div>
      </section>
      <section className="portal-case-section" id="arcana-demonstracao" aria-labelledby="arcana-demo-title">
        <div className="eyebrow"><span className="star-sigil">✦</span> POR DENTRO DO JOGO</div>
        <h2 id="arcana-demo-title">O protótipo em <em>ação.</em></h2>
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
      <section className="portal-case-section portal-resources" id="arcana-materiais" aria-labelledby="arcana-resources-title">
        <div className="eyebrow"><span className="star-sigil">✦</span> ACESSO & MATERIAIS</div>
        <h2 id="arcana-resources-title">Experimente a <em>demo.</em></h2>
        <p className="portal-section-description">A versão 0.1 foi preservada como registro jogável do projeto. O desenvolvimento está pausado, sem previsão de retorno.</p>
        <div className="portal-resource-grid arcana-resource-grid">
          {project.links.map(link => <a key={link.href} href={link.href} download="ArcanaSurvivor-demo-v0.1-Windows.zip" className="portal-resource-card">
            <Icon name="gamepad" size={26}/>
            <div><strong>{link.label}</strong><span>Windows 64 bits · ZIP · 52,5 MB</span></div>
            <Icon name="download" size={20}/>
          </a>)}
        </div>
        <p className="portal-release-note">Extraia o ZIP e execute demo0.1.exe no Windows. Esta é uma versão experimental, não um lançamento comercial. Não há versão para navegador ou celular disponível.</p>
      </section>
      <section className="portal-case-section" aria-labelledby="arcana-about-title">
        <div className="eyebrow"><span className="star-sigil">✦</span> SOBRE O PROJETO</div>
        <h2 id="arcana-about-title">Aprendendo ao <em>criar.</em></h2>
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
