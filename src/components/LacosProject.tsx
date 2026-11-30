import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { Icon } from "./Icons";
import { LacosArtbook } from "./LacosArtbook";

const reader = "/lacos-de-esperanca/leitor/";
export function LacosProject({project, nextProject}: {project: Project; nextProject: Project}) {
  return <main id="conteudo" className="case-page lacos-case"><div className="content-wrap">
    <Link className="button button-quiet case-back" href="/projetos"><Icon name="arrow" size={16}/> Todos os projetos</Link>
    <section className="lacos-hero" aria-labelledby="lacos-title">
      <div className="lacos-hero-copy"><span className="eyebrow"><span className="star-sigil">✦</span> LITERATURA · FANTASIA · CRIAÇÃO AUTORAL</span><h1 id="lacos-title">Laços de <em>Esperança.</em></h1><p className="lacos-tagline">Um romance de fantasia sobre distância, tempo e os laços que permanecem.</p><p className="lacos-author">Henrique Machado Souza</p><div className="lacos-ornament" aria-hidden="true">✧</div><p>{project.description}</p><div className="lacos-actions"><a className="button lacos-primary" href={`${reader}index.html`}><Icon name="book"/> Ler o livro em 3D <Icon name="arrow"/></a><a className="button button-quiet" href={`${reader}livro.pdf`} download><Icon name="download"/> Baixar PDF</a></div><div className="lacos-meta"><span>Edição ilustrada</span><span>7 anos de produção</span><span>10 capítulos</span><span>114 páginas</span><span>Acesso gratuito</span></div></div>
      <a href={`${reader}index.html`} className="lacos-book-link" aria-label="Abrir o leitor 3D de Laços de Esperança"><div className="lacos-book-cover"><Image src={project.image} alt="Capa original de Laços de Esperança" width={700} height={1050} priority sizes="(max-width: 760px) 65vw, 340px"/></div><span>Explore o livro interativo <Icon name="arrow" size={16}/></span></a>
    </section>
    <section className="lacos-reader-section" aria-labelledby="lacos-read-title"><div><span className="eyebrow">UMA EXPERIÊNCIA DE LEITURA</span><h2 id="lacos-read-title">Um livro, <em>além das páginas.</em></h2><p>Uma edição digital que recria a experiência de um livro de capa dura: examine a capa, a lombada e a contracapa, abra as guardas decoradas e folheie a obra original.</p><p>O leitor possui zoom por roda ou pinça, sumário interativo, leitura em página dupla ou única e retomada da última posição no mesmo navegador.</p></div><div className="lacos-reader-preview"><div className="lacos-preview-spread"><Image src={`${reader}texturas/guarda-esquerda.webp`} alt="Guarda interna esquerda" width={700} height={1050} loading="lazy"/><Image src={`${reader}texturas/guarda-direita.webp`} alt="Guarda interna direita" width={700} height={1050} loading="lazy"/></div><p>Guardas internas da edição de coleção.</p></div></section>
    <LacosArtbook/>
    <section className="lacos-process" aria-labelledby="lacos-process-title">
      <span className="eyebrow">BASTIDORES DA OBRA</span>
      <h2 id="lacos-process-title">Da escrita à <em>edição ilustrada.</em></h2>
      <div className="lacos-origin">
        <div className="lacos-origin-duration"><span className="lacos-origin-number" aria-hidden="true">7</span><span className="lacos-origin-label">anos de produção</span><span className="lacos-origin-ornament" aria-hidden="true">✧</span></div>
        <div className="lacos-origin-copy"><span className="eyebrow">UM OLHAR DO AUTOR</span><h3>Uma história construída ao longo do tempo.</h3>
          <p>Laços de Esperança é um livro que começou a ser escrito por um garoto de 13 anos, movido pelo sonho de fazer felizes as pessoas que amava, e que acabou sendo terminado por alguém prestes a completar 21 anos.</p>
          <p>Ele foi feito e refeito tantas vezes que perdi a conta. Mais do que criar um livro, eu queria criar um mundo com emoção, sentimento e conforto — aquilo que sempre procuro transmitir quando escrevo.</p>
          <p>Cada personagem carrega uma pequena inspiração em pessoas que marcaram ou que ainda marcam a minha vida. Um livro que trata de recomeços, amor, saudade e até um pouco de aceitação, hoje representa muito mais quem sou como autor do que as referências que me inspiraram no passado. Essa jornada me ensinou que tudo pode ter sua hora e que nem sempre as coisas precisam acontecer como esperamos.</p>
          <p>Eu era apenas um garoto escrevendo um livro nas folhas de um caderno extra que levava para a escola. Hoje, posso dizer que sou um autor e uma pessoa totalmente diferente.</p>
          <p>As artes deste livro foram dirigidas com todo o amor e carinho. Cada prancha conceitual e cada pequeno detalhe foram pensados a partir do quanto amo esses personagens e do quanto amei escrever e trabalhar com eles.</p>
          <p>Talvez este livro nunca seja publicado em lojas, mas o guardo em meu portfólio como uma forma de eternizar todo o meu amor e carinho pela composição desta obra. Cada pequeno detalhe foi construído não apenas por mim, mas também pelas pessoas que passaram pela minha vida durante a longa produção deste livro.</p>
          <p>Deixo aqui meus agradecimentos a todos e um recado:</p>
          <p className="lacos-origin-message"><strong>Acredite em si e em seus sonhos. Corra atrás deles e faça com que se realizem.</strong></p>
          <p className="lacos-origin-signature">Henrique Machado Souza</p>
        </div>
      </div>
      <div className="lacos-production" aria-labelledby="lacos-production-title">
        <div className="lacos-production-heading"><span className="eyebrow">O PROCESSO CRIATIVO</span><h3 id="lacos-production-title">Uma obra, três dimensões.</h3><p>Da narrativa no papel à experiência de leitura digital, cada etapa contribuiu para dar forma ao universo do livro.</p></div>
        <div className="lacos-process-grid">
          <article>
            <div className="lacos-stage-visual"><Image src={`${reader}texturas/abertura-panoramica.webp`} alt="Paisagem de abertura do livro" width={600} height={450} loading="lazy" sizes="(max-width: 760px) 90vw, 380px"/></div>
            <div className="lacos-stage-copy"><div className="lacos-stage-kicker"><Icon name="book" size={19}/><span>01 · NARRATIVA</span></div><h4>Escrita e universo</h4><p>Sete anos de escrita, reescrita e construção de um mundo de fantasia. Personagens, magia elemental e experiências humanas se encontram em dez capítulos sobre afeto, amadurecimento e segundas chances.</p></div>
          </article>
          <article>
            <div className="lacos-stage-visual lacos-stage-concept"><Image src="/lacos-de-esperanca/artbook/mundo-elementos.webp" alt="Detalhe da prancha conceitual O Mundo dos Elementos" width={768} height={512} loading="lazy" sizes="(max-width: 760px) 90vw, 380px"/></div>
            <div className="lacos-stage-copy"><div className="lacos-stage-kicker"><Icon name="palette" size={19}/><span>02 · IDENTIDADE VISUAL</span></div><h4>Direção artística</h4><p>Criação e revisão de 31 pranchas conceituais, entre personagens, cenários, objetos e evoluções. Ilustrações e vinhetas desenvolvidas com auxílio de IA, sob direção artística, para preservar a identidade e a continuidade da narrativa.</p></div>
          </article>
          <article>
            <div className="lacos-stage-visual lacos-stage-guards"><Image src={`${reader}texturas/guarda-esquerda.webp`} alt="" width={683} height={1024} loading="lazy" sizes="190px"/><Image src={`${reader}texturas/guarda-direita.webp`} alt="Detalhes das guardas da edição ilustrada" width={683} height={1024} loading="lazy" sizes="190px"/></div>
            <div className="lacos-stage-copy"><div className="lacos-stage-kicker"><Icon name="code" size={19}/><span>03 · EDIÇÃO DIGITAL</span></div><h4>Projeto editorial e leitura</h4><p>Diagramação de 114 páginas, identidade tipográfica e acabamento inspirado em livros de coleção. O leitor 3D une literatura e desenvolvimento web, com folheamento, zoom, sumário interativo e adaptação para dispositivos móveis.</p></div>
          </article>
        </div>
      </div>
      <section className="lacos-credits" aria-labelledby="lacos-credits-title">
        <div className="lacos-credits-identity"><span className="eyebrow">CRÉDITOS DA OBRA</span><h3 id="lacos-credits-title">Henrique Machado Souza</h3><p>Autor da obra</p><span className="lacos-credit-ornament" aria-hidden="true">✧</span></div>
        <dl className="lacos-credits-details"><div><dt>Responsabilidades</dt><dd>Texto, direção artística e editorial.</dd></div><div><dt>Ilustrações e projeto gráfico</dt><dd>Desenvolvidos com auxílio de inteligência artificial.</dd></div><div><dt>Edição ilustrada · 2026</dt><dd>Publicação digital independente, de acesso gratuito.</dd></div></dl>
        <div className="lacos-credits-end"><p>Uma história para compartilhar, guardar e revisitar.</p><div className="lacos-actions"><a className="button lacos-primary" href={`${reader}index.html`}><Icon name="book"/> Ler o livro <Icon name="arrow"/></a><a className="button button-quiet" href={`${reader}livro.pdf`} download><Icon name="download"/> Baixar PDF</a></div></div>
      </section>
    </section>
    <Link className="next-case" href={`/projetos/${nextProject.slug}`}><span>PRÓXIMO PROJETO</span><strong>{nextProject.shortName}</strong><Icon name="arrow" size={30}/></Link>
  </div></main>;
}
