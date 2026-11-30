import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icons";
import { MindVideo } from "./MindVideo";
import { fragments } from "./CelesteJourney";
import { CelesteFeather } from "./CelesteFeather";
import type { Project } from "@/data/projects";

const contributions = [
  { title: "Direção", text: "Participação na condução da produção colaborativa da animação.", icon: "play" },
  { title: "Roteiro", text: "Construção da narrativa e abordagem dos temas de saúde mental.", icon: "book" },
  { title: "Dublagem", text: "Voz dos personagens Aurora e Alex.", icon: "headphones" },
  { title: "Identidade visual", text: "Criação do logotipo original, unindo coração, cérebro e elementos florais.", icon: "palette" },
] as const;

export function MindProject({ project }: { project: Project }) {
  const youtube = project.links[0];
  const genially = project.links[1];
  return <main id="conteudo" className="case-page portal-case mind-case">
    <div className="content-wrap">
      <Link className="button button-quiet case-back" href="/projetos"><Icon name="arrow" size={16}/> Todos os projetos</Link>
      <section className="mind-hero" aria-labelledby="mind-title">
        <div className="mind-hero-logo"><Image src={project.image} alt="Logotipo original do Mind About Me, criado por Henrique Machado: coração, cérebro e flores em branco sobre preto" fill priority sizes="(max-width: 650px) 80vw, 390px"/></div>
        <div className="mind-hero-copy">
          <span className="eyebrow"><span className="star-sigil">✦</span> AUDIOVISUAL & EDUCAÇÃO / 07</span>
          <h1 id="mind-title">Mind About Me</h1>
          <p className="portal-case-tagline">Histórias que nos ajudam a compreender.</p>
          <p className="portal-case-summary">{project.summary}</p>
          <div className="portal-case-actions">
            <a className="button button-primary" href="#mind-animacao"><Icon name="play" size={17}/> Assistir à animação</a>
            <a className="button button-quiet" href="#mind-jornada">Conhecer a iniciativa <Icon name="arrow" size={16}/></a>
          </div>
        </div>
      </section>
      <section className="portal-case-section" id="mind-animacao" aria-labelledby="mind-animation-title">
        <span className="eyebrow"><span className="star-sigil">✦</span> A ANIMAÇÃO ORIGINAL</span>
        <h2 id="mind-animation-title">Da arte à <em>reflexão.</em></h2>
        <div className="portal-demo-grid">
          <div className="mind-film">
            <MindVideo />
            <div className="mind-film-caption"><span>Animação 2D · Produção colaborativa</span><a href={youtube.href} target="_blank" rel="noopener noreferrer">Abrir no YouTube <Icon name="external" size={14}/></a></div>
          </div>
          <aside className="portal-facts" aria-label="Informações do projeto">
            <div className="portal-fact"><h3>CONTEXTO</h3><p>{project.status}</p></div>
            <div className="portal-fact"><h3>MINHA PARTICIPAÇÃO</h3><p>{project.role}</p></div>
            <div className="portal-fact"><h3>ÁREAS</h3><div className="about-chips">{project.stack.map(s => <span key={s}>{s}</span>)}</div></div>
          </aside>
        </div>
        <p className="portal-section-description mind-context">{project.description}</p>
      </section>
      <section className="portal-case-section" aria-labelledby="mind-contributions-title">
        <span className="eyebrow"><span className="star-sigil">✦</span> MINHAS CONTRIBUIÇÕES</span>
        <h2 id="mind-contributions-title">Por trás da <em>produção.</em></h2>
        <div className="mind-contributions">{contributions.map(c => <article key={c.title}><Icon name={c.icon} size={24}/><h3>{c.title}</h3><p>{c.text}</p></article>)}</div>
        <div className="mind-credits">
          <div><h3>Uma criação em equipe.</h3><p>A animação foi um trabalho colaborativo. Os créditos originais registram a participação de toda a equipe e do orientador.</p><a href="/images/mind-creditos-legiveis.webp" target="_blank" rel="noopener noreferrer" className="button button-quiet">Ampliar créditos <Icon name="external" size={16}/></a></div>
          <figure><Image src="/images/mind-creditos-legiveis.webp" width={1920} height={1080} alt="Quadro original de créditos da animação, com os nomes e funções dos integrantes da equipe" sizes="(max-width: 800px) 100vw, 600px"/><figcaption>Créditos originais da produção, com contraste ajustado para leitura. <a href="/images/mind-creditos.jpg" target="_blank" rel="noopener noreferrer">Ver imagem sem tratamento</a>.</figcaption></figure>
        </div>
      </section>
      <section className="portal-case-section" id="mind-jornada" aria-labelledby="mind-journey-title">
        <span className="eyebrow"><span className="star-sigil">✦</span> ALÉM DA ANIMAÇÃO</span>
        <h2 id="mind-journey-title">Uma ideia que foi <em>além.</em></h2>
        <ol className="mind-timeline">
          <li><span className="mind-timeline-number">01</span><div><h3>O nascimento do Mind About Me</h3><p>Durante minha formação no SENAC, a equipe produziu uma animação 2D para conversar sobre saúde emocional com jovens, utilizando uma linguagem narrativa acessível.</p></div><figure><Image src="/images/mind-diario.webp" width={1760} height={990} alt="Cena do diário na animação Mind About Me" sizes="(max-width: 650px) 100vw, 440px"/><figcaption>Diário da animação, parte da linguagem visual do projeto.</figcaption></figure></li>
          <li><span className="mind-timeline-number">02</span><div><h3>Celeste e a saúde mental</h3><p>O jogo Celeste tornou-se um ponto de partida para abordar desafios emocionais, autoconhecimento e perseverança. A narrativa do jogo ajudou a construir uma palestra de reflexão e diálogo com estudantes.</p><p>O conteúdo foi revisado a partir de novas leituras e experiências, incorporando também a animação em versões posteriores.</p></div><figure><Image src="/images/mind-celeste.webp" width={1280} height={720} alt="Arte de Celeste: personagem sentada diante de um céu estrelado e montanhas" sizes="(max-width: 650px) 100vw, 440px"/><figcaption>Celeste — referência artística e narrativa da palestra.</figcaption></figure></li>
          <li><span className="mind-timeline-number">03</span><div><h3>Compartilhando conhecimento</h3><p>Após a formação, dei continuidade individual ao projeto educativo, realizando palestras voluntárias em parceria com o SENAC para novas turmas do ensino médio, durante dois anos. A cada edição, busquei reformular a apresentação e aprofundar o estudo de Celeste.</p><p>Nas primeiras versões, a palestra também contou com o apoio do grupo Cultura de Paz, por meio de uma roda de conversa que ampliou o diálogo sobre saúde mental no ambiente educativo.</p></div><figure><Image src="/images/mind-palestra-cultura-de-paz.webp" width={1260} height={945} alt="Registro da palestra Aprendendo sobre saúde mental com Celeste, com participantes da roda de conversa no auditório" sizes="(max-width: 650px) 100vw, 440px"/><figcaption>Registro da palestra “Aprendendo sobre saúde mental com Celeste”, com a participação do grupo Cultura de Paz.</figcaption></figure></li>
        </ol>
      </section>
      <section className="portal-case-section mind-lecture" id="mind-palestra" aria-labelledby="mind-lecture-title">
        <span className="eyebrow"><span className="star-sigil">✦</span> EDUCAÇÃO ATRAVÉS DOS JOGOS</span>
        <h2 id="mind-lecture-title">Uma montanha, diferentes <em>desafios.</em></h2>
        <div className="mind-lecture-intro">
          <div className="mind-lecture-copy">
            <h3>Aprendendo sobre saúde mental com Celeste</h3>
            <p>A palestra nasceu da proposta de utilizar os jogos como ferramentas de educação e reflexão.</p>
            <p>A escolha de Celeste não foi por acaso. O jogo aborda a saúde mental de maneira explícita e implícita, utilizando sua narrativa, seus personagens, seus cenários e até mesmo suas mecânicas para representar conflitos internos e experiências humanas.</p>
            <p>A montanha que Madeline busca escalar pode ser interpretada como uma metáfora para os desafios que enfrentamos ao longo da vida. Cada obstáculo, queda e nova tentativa representa a importância da perseverança, mas também do respeito aos próprios limites e da compreensão de que superar dificuldades nem sempre é uma jornada linear.</p>
          </div>
          <CelesteFeather />
        </div>
        <div className="mind-fragments-heading">
          <span className="eyebrow"><span className="star-sigil">✦</span> NARRATIVA & JOGABILIDADE</span>
          <h3>Fragmentos da jornada.</h3>
          <p>Quatro perspectivas que se encontram ao longo da subida, sem uma ordem obrigatória para vivenciá-las.</p>
        </div>
        <div className="mind-fragments" aria-label="Quatro elementos da interpretação do jogo">
          {fragments.map((fragment, index) => <article className="mind-fragment" key={fragment.id} id={`mind-fragment-${fragment.id}`}>
            <figure className="mind-fragment-art">
              <Image src={fragment.image} width={fragment.width} height={fragment.height} alt={fragment.alt} sizes="(max-width: 650px) 100vw, 580px"/>
              <span className="mind-fragment-number" aria-hidden="true">0{index + 1}</span>
            </figure>
            <div className="mind-fragment-copy">
              <span className="mind-fragment-subtitle">{fragment.subtitle}</span>
              <h4>{fragment.title}</h4>
              {fragment.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </article>)}
        </div>
        <p className="mind-fragments-note">Imagens de Celeste utilizadas como referências visuais da palestra. Direitos reservados aos respectivos criadores.</p>
        <section className="mind-gameplay-reflection" aria-labelledby="mind-gameplay-title">
          <span className="eyebrow"><span className="star-sigil">✦</span> A JOGABILIDADE TAMBÉM CONTA UMA HISTÓRIA</span>
          <h3 id="mind-gameplay-title">A cada tentativa, uma pequena <em>conquista.</em></h3>
          <div className="mind-lecture-copy">
            <p>Em Celeste, a dificuldade não está separada da narrativa: ela faz parte daquilo que o jogo busca transmitir.</p>
            <p>Cada erro é uma oportunidade de aprendizado. Cada nova tentativa permite perceber algo que antes não conseguíamos enxergar. E cada fase concluída carrega a satisfação de uma conquista que, momentos antes, poderia parecer impossível.</p>
            <p>Enquanto Madeline aprende a compreender seus próprios conflitos e a enfrentar seus desafios, o jogador também desenvolve suas habilidades, aprende a lidar com a frustração e descobre novas maneiras de superar obstáculos.</p>
            <p>Essa conexão entre narrativa e jogabilidade é um dos principais motivos pelos quais escolhi Celeste como ferramenta educativa. Sua mensagem não é apenas contada, mas também vivenciada.</p>
          </div>
        </section>
        <div className="mind-lecture-details">
          <div className="mind-lecture-copy">
            <h3>Da interpretação à prática educativa</h3>
            <p>Os personagens e as situações do jogo permitem abordar diferentes experiências humanas, incluindo solidão e os nossos próprios “monstros interiores”. Na palestra, esses momentos são usados para aproximar a reflexão da realidade dos estudantes.</p>
            <p>Nas primeiras edições, a palestra também contou com o apoio do grupo Cultura de Paz, por meio de uma roda de conversa que ampliou o diálogo sobre saúde mental.</p>
            <p>Após concluir minha formação, dei continuidade voluntária ao projeto durante dois anos, em parceria com o SENAC, apresentando a palestra anualmente às novas turmas do primeiro ano do ensino médio.</p>
            <p>A cada edição, revisitava o jogo, aprofundava meus estudos e reformulava a apresentação com novos aprendizados e reflexões. O conteúdo também passou a incorporar a animação Mind About Me, ampliando a proposta educativa original.</p>
          </div>
          <aside className="mind-lecture-themes" aria-labelledby="mind-themes-title">
            <h3 id="mind-themes-title">Temas abordados</h3>
            <ul>{["Ansiedade e respiração","Aceitação e autoconhecimento","Autocrítica e perfeccionismo","Empatia e apoio emocional","Medo e superação","Solidão e luto"].map(theme => <li key={theme}><span aria-hidden="true">✦</span>{theme}</li>)}</ul>
          </aside>
        </div>
        <div className="mind-lecture-facts">
          <div><strong>2 anos</strong><span>De continuidade voluntária após a formação</span></div>
          <div><strong>SENAC</strong><span>Parceria educacional</span></div>
          <div><strong>Cultura de Paz</strong><span>Apoio nas primeiras edições</span></div>
        </div>
        <p className="mind-lecture-conclusion">Mais do que falar sobre um jogo, a iniciativa busca demonstrar como a arte e os jogos digitais podem ser instrumentos de educação, acolhimento, diálogo e reflexão sobre a experiência humana.</p>
        <div className="portal-case-actions"><a className="button button-primary" href={genially.href} target="_blank" rel="noopener noreferrer">Explorar apresentação original <Icon name="external" size={16}/></a></div>
      </section>
      <Link href="/projetos" className="next-case"><span>BIBLIOTECA DE PROJETOS</span><strong>Explorar outras criações</strong><Icon name="arrow" size={30}/></Link>
    </div>
  </main>;
}
