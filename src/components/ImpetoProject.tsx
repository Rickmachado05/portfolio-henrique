import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { impetoBook, impetoChapters, impetoResources, impetoAuthorNote, impetoArtwork, type ImpetoArtSlot } from "@/data/impeto";
import { Icon, type IconName } from "./Icons";

const pillars: { icon: IconName; title: string; description: string }[] = [
  { icon: "dice", title: "Regras universais", description: "Uma base de testes, perícias e decisões narrativas para diferentes universos e campanhas." },
  { icon: "users", title: "Personagens personalizáveis", description: "Criação de personagens, construção de habilidades, equipamentos e evolução por marcos." },
  { icon: "spark", title: "Ferramentas para mestres", description: "Regras de combate, criação de NPCs, inimigos e chefes, tutorial para construir campanhas e uma campanha de exemplo para explorar o sistema na prática." },
  { icon: "book", title: "Primeiros passos", description: "Aprenda a jogar RPG sem precisar de conhecimento prévio, conhecendo os conceitos e as regras fundamentais." },
  { icon: "compass", title: "Sua primeira mestragem", description: "Orientações para planejar e conduzir suas primeiras aventuras, mesmo que você nunca tenha mestrado antes." },
  { icon: "layers", title: "Liberdade para veteranos", description: "Flexibilidade para experimentar mecânicas, adaptar regras e desenvolver novas possibilidades para suas mesas." },
];
const stages: { title: string; description: string; art: ImpetoArtSlot; icon: IconName }[] = [
  { title: "Design do sistema", description: "Definição das regras, da estrutura de personagens e das ferramentas que dão forma ao jogo.", art: impetoArtwork.design, icon: "dice" },
  { title: "Escrita e documentação", description: "Organização dos conceitos em capítulos, explicações e orientações de consulta para jogadores e mestres.", art: impetoArtwork.writing, icon: "book" },
  { title: "Identidade editorial", description: "Composição ilustrada, organização visual das páginas e adaptação para leitura digital.", art: impetoArtwork.editorial, icon: "palette" },
];

// Os espaços têm proporções estáveis; nenhuma imagem é requisitada antes de existir.
function ImpetoArt({ art, icon, sizes }: { art: ImpetoArtSlot; icon: IconName; sizes: string }) {
  return art.src ? <Image src={art.src} alt={art.alt} fill sizes={sizes}/> : <div className="impeto-art-placeholder" role="img" aria-label={`Espaço reservado: ${art.label}`}><span className="impeto-art-mark" aria-hidden="true"><Icon name={icon} size={34}/></span><span>{art.label}</span><small>Ilustração em preparação</small></div>;
}

export function ImpetoProject({ project, nextProject }: { project: Project; nextProject: Project }) {
  const reader = project.reader!;
  return <main id="conteudo" className="case-page lacos-case impeto-case"><div className="content-wrap">
    <Link className="button button-quiet case-back" href="/projetos"><Icon name="arrow" size={16}/> Todos os projetos</Link>
    <section className="lacos-hero" aria-labelledby="impeto-title">
      <div className="lacos-hero-copy">
        <span className="eyebrow"><span className="star-sigil">✦</span> GAME DESIGN · RPG DE MESA · CRIAÇÃO AUTORAL</span>
        <h1 id="impeto-title">Ímpeto <em>RPG 1.0.</em></h1>
        <p className="lacos-tagline">Um sistema para criar, adaptar e viver infinitas histórias.</p>
        <p className="lacos-author">Henrique Machado Souza</p>
        <div className="lacos-ornament" aria-hidden="true">✧</div>
        <p>{project.description}</p>
        <div className="lacos-actions"><a className="button lacos-primary" href={reader}><Icon name="book"/> Ler o livro <Icon name="arrow"/></a><a className="button button-quiet" href="#impeto-materiais">Materiais de jogo <Icon name="chevron"/></a></div>
        <div className="lacos-meta"><span>{impetoBook.edition}</span><span>{impetoBook.pages} páginas</span><span>{impetoChapters.length} capítulos</span><span>Acesso gratuito</span></div>
      </div>
      <a href={reader} className="lacos-book-link" aria-label="Abrir o leitor digital do Ímpeto RPG"><div className="lacos-book-cover"><Image src={project.image} alt="Capa ilustrada de Ímpeto RPG" width={1056} height={1500} priority sizes="(max-width: 760px) 65vw, 340px"/></div><span>Explore o livro interativo <Icon name="arrow" size={16}/></span></a>
    </section>

    <section className="impeto-section" aria-labelledby="impeto-system-title">
      <span className="eyebrow">O SISTEMA</span><h2 id="impeto-system-title">Liberdade para <em>criar e adaptar.</em></h2>
      <p className="impeto-intro">Ímpeto é um sistema universal desenvolvido para diferentes histórias, universos e níveis de experiência. Seja para quem nunca jogou ou mestrou RPG ou para quem já possui anos de experiência, o livro oferece ferramentas para aprender, criar e conduzir aventuras.</p>
      <div className="impeto-three-grid">{pillars.map(p => <article className="impeto-pillar" key={p.title}><span className="impeto-icon"><Icon name={p.icon} size={24}/></span><h3>{p.title}</h3><p>{p.description}</p></article>)}</div>
    </section>

    <section className="lacos-reader-section" aria-labelledby="impeto-read-title">
      <div><span className="eyebrow">UMA EXPERIÊNCIA DE LEITURA</span><h2 id="impeto-read-title">Regras que ganham <em>vida.</em></h2><p>Explore o livro ilustrado em uma interface dedicada, com sumário interativo, navegação por página, zoom e marcadores. A última posição fica salva no navegador para continuar de onde parou.</p><p>Leia em página dupla no computador ou em página única no celular.</p><div className="lacos-actions"><a className="button button-quiet" href={reader}>Abrir leitor <Icon name="arrow" size={16}/></a></div></div>
      <div className="lacos-reader-preview impeto-reader-art"><div className="impeto-art-frame"><ImpetoArt art={impetoArtwork.reader} icon="book" sizes="(max-width: 760px) 90vw, 600px"/></div></div>
    </section>

    <section className="impeto-section" id="impeto-materiais" aria-labelledby="impeto-material-title">
      <span className="eyebrow">RECURSOS DE JOGO</span><h2 id="impeto-material-title">Tudo para levar <em>à mesa.</em></h2><p className="impeto-intro">Consulte o livro de regras, explore O Farol Silencioso e baixe materiais de apoio. A edição ilustrada reúne os 11 capítulos, a aventura introdutória completa e materiais para o playtest.</p>
      <div className="impeto-resource-grid">{impetoResources.map(resource => <article className="impeto-resource" key={resource.title}><span className="impeto-icon"><Icon name={resource.icon} size={24}/></span><div><h3>{resource.title}</h3><p>{resource.description}</p>{resource.href ? <a className="impeto-resource-link" href={resource.href} download={resource.download || undefined}><Icon name={resource.download ? "download" : "arrow"} size={16}/> {resource.download ? "Baixar material" : resource.pdfHref ? "Ler online" : "Abrir material"}</a> : <span className="impeto-pending">Em breve</span>}{resource.pdfHref && <><span aria-hidden="true"> · </span><a className="impeto-resource-link" href={resource.pdfHref} download><Icon name="download" size={16}/> Baixar PDF</a></>}</div></article>)}</div>
    </section>

    <section className="impeto-section" aria-labelledby="impeto-process-title">
      <span className="eyebrow">BASTIDORES DA CRIAÇÃO</span><h2 id="impeto-process-title">Do sistema <em>à mesa.</em></h2><p className="impeto-intro">{project.role}</p>
      <div className="portal-about-grid case-two-col"><div><h3>O que eu queria resolver</h3><ul>{project.objectives.map(o => <li key={o}>{o}</li>)}</ul></div><div><h3>O que foi desenvolvido</h3><ul>{project.features.map(f => <li key={f}>{f}</li>)}</ul></div></div>
      <div className="lacos-production"><div className="lacos-production-heading"><span className="eyebrow">O PROCESSO CRIATIVO</span><h3>Da ideia ao livro.</h3><p>Três dimensões do desenvolvimento do Ímpeto.</p></div><div className="lacos-process-grid">{stages.map((stage, index) => <article key={stage.title}><div className="lacos-stage-visual impeto-stage-visual"><ImpetoArt art={stage.art} icon={stage.icon} sizes="(max-width: 760px) 90vw, 350px"/></div><div className="lacos-stage-copy"><span className="lacos-stage-kicker"><Icon name={stage.icon}/> ETAPA {String(index + 1).padStart(2,"0")}</span><h4>{stage.title}</h4><p>{stage.description}</p></div></article>)}</div></div>
      <div className="about-chips">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
      <div className="impeto-author-note"><span className="eyebrow">UM OLHAR DO AUTOR</span><h3>Por que criei o Ímpeto?</h3>{impetoAuthorNote ? <><div className="impeto-author-text">{impetoAuthorNote.split("\n\n").map((paragraph,index) => <p key={index}>{paragraph}</p>)}</div><p className="lacos-origin-signature">Henrique Machado Souza</p></> : <p className="impeto-author-placeholder">Espaço reservado para o relato do autor sobre a origem e a evolução do sistema.</p>}</div>
    </section>

    <section className="impeto-section impeto-final" aria-labelledby="impeto-credits-title">
      <div className="lacos-credits"><div className="lacos-credits-identity"><span className="eyebrow">CRÉDITOS DA OBRA</span><h3 id="impeto-credits-title">Ímpeto RPG 1.0</h3><p>Henrique Machado Souza</p><div className="lacos-credit-ornament" aria-hidden="true">✧</div></div><dl className="lacos-credits-details"><div><dt>Criação e design do sistema</dt><dd>Henrique Machado Souza</dd></div><div><dt>Publicação</dt><dd>Distribuição gratuita · Novembro de 2026</dd></div><div><dt>Formato</dt><dd>Livro de regras ilustrado e leitor digital</dd></div></dl><div className="lacos-credits-end"><p>Um convite para criar a sua própria história.</p><div className="lacos-actions"><a className="button lacos-primary" href={reader}><Icon name="book"/> Ler o livro <Icon name="arrow"/></a></div></div></div>
      <p className="impeto-edition-note">{project.note} O leitor exibe páginas em imagem; a transcrição integral ainda não está disponível.</p>
    </section>
    <Link href={`/projetos/${nextProject.slug}`} className="next-case"><span>PRÓXIMO PROJETO</span><strong>{nextProject.shortName}</strong><Icon name="arrow" size={30}/></Link>
  </div></main>;
}
