import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icons";
import { MediaGallery } from "./MediaGallery";
import type { Project } from "@/data/projects";

// Estudo de caso colaborativo com o mesmo padrão visual do Portal do Mestre.
export function RuralProject({ project, nextProject }: { project: Project; nextProject: Project }) {
  const gallery = project.media;
  const importSteps = [
    { title: "Documento PDF", text: "Arquivo no formato específico do cliente." },
    { title: "Extração em JSON", text: "Conversão dos dados em uma estrutura organizada." },
    { title: "Conferência", text: "Revisão dos dados extraídos antes de salvar." },
    { title: "Banco de dados", text: "Persistência após a conferência, quando conectado." },
  ];
  return <main id="conteudo" className="case-page portal-case rural-case">
    <div className="content-wrap">
      <Link className="button button-quiet case-back" href="/projetos"><Icon name="arrow" size={16}/> Todos os projetos</Link>
      <section className="portal-case-hero" aria-labelledby="rural-title">
        <div className="portal-case-art"><Image src={project.image} alt={project.conceptArtAlt || project.title} fill priority sizes="(max-width: 800px) 100vw, 1190px"/><span className="featured-art-caption">ARTE CONCEITUAL</span></div>
        <div className="portal-case-copy">
          <span className="eyebrow"><span className="star-sigil">✦</span> PROJETO COLABORATIVO / 02</span>
          <h1 id="rural-title">{project.title}</h1>
          <p className="portal-case-tagline">Tecnologia para organizar o campo.</p>
          <p className="portal-case-summary">{project.summary}</p>
          <div className="portal-case-actions">
            <a className="button button-primary" href="#rural-demonstracao"><Icon name="code" size={17}/> Ver interfaces</a>
            <a className="button button-quiet" href="#rural-materiais">Materiais disponíveis <Icon name="arrow" size={16}/></a>
          </div>
        </div>
      </section>
      <section className="portal-case-section" id="rural-demonstracao" aria-labelledby="rural-demo-title">
        <div className="eyebrow"><span className="star-sigil">✦</span> POR DENTRO DO SISTEMA</div>
        <h2 id="rural-demo-title">Conheça as <em>interfaces.</em></h2>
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
      <section className="portal-case-section rural-import" aria-labelledby="rural-import-title">
        <div className="eyebrow"><span className="star-sigil">✦</span> MINHA CONTRIBUIÇÃO INDIVIDUAL</div>
        <h2 id="rural-import-title">Do PDF aos <em>dados estruturados.</em></h2>
        <p className="portal-section-description">Desenvolvi individualmente o importador de documentos em PDF, adaptado ao formato utilizado pelo cliente. O fluxo organiza as informações em JSON e permite conferir os dados antes de persistir no banco.</p>
        <ol className="rural-import-steps" aria-label="Etapas do importador">
          {importSteps.map((step, i) => <li key={step.title}>
            <span className="rural-step-number">{String(i + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3><p>{step.text}</p>
          </li>)}
        </ol>
        <p className="portal-demo-note"><Icon name="spark" size={16}/><span>Fluxo conceitual da implementação original. A gravação no banco não está demonstrada nas capturas atuais.</span></p>
      </section>
      <section className="portal-case-section portal-resources" id="rural-materiais" aria-labelledby="rural-resources-title">
        <div className="eyebrow"><span className="star-sigil">✦</span> ACESSO & MATERIAIS</div>
        <h2 id="rural-resources-title">Explore o <em>código.</em></h2>
        <p className="portal-section-description">Acompanhe o repositório coletivo e o histórico de desenvolvimento do projeto. Não há uma versão web funcional confirmada para demonstração.</p>
        <div className="portal-resource-grid rural-resource-grid">
          {project.links.map(link => {
            const isGithub = new URL(link.href).hostname === "github.com";
            return <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="portal-resource-card">
              <Icon name={isGithub ? "github" : "external"} size={26}/>
              <div><strong>{link.label}</strong><span>{link.detail ?? (isGithub ? "GitHub · Repositório coletivo" : "Vercel · Versão web")}</span></div>
              <Icon name="external" size={20}/>
            </a>;
          })}
        </div>
      </section>
      <section className="portal-case-section" aria-labelledby="rural-about-title">
        <div className="eyebrow"><span className="star-sigil">✦</span> SOBRE O PROJETO</div>
        <h2 id="rural-about-title">Da necessidade à <em>solução.</em></h2>
        <p className="portal-section-description">{project.description}</p>
        <div className="portal-about-grid case-two-col">
          <div><h3>O que buscávamos resolver</h3><ul>{project.objectives.map(o => <li key={o}>{o}</li>)}</ul></div>
          <div><h3>O que a equipe desenvolveu</h3><ul>{project.features.map(f => <li key={f}>{f}</li>)}</ul></div>
        </div>
      </section>
      <Link href={`/projetos/${nextProject.slug}`} className="next-case"><span>PRÓXIMO PROJETO</span><strong>{nextProject.shortName}</strong><Icon name="arrow" size={30}/></Link>
    </div>
  </main>;
}
