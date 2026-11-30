import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/Icons";
import { FeaturedProjectMenu } from "@/components/FeaturedProjectMenu";
import { featuredProjects } from "@/data/projects";
import { CreativeLibrary } from "@/components/CreativeLibrary";
import { AboutProfile } from "@/components/AboutProfile";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return <main id="conteudo" className="home-page">
    <section id="inicio" className="hero">
      <Image src="/images/hero-lofi.webp" fill priority sizes="100vw" alt="" className="hero-illustration" />
      <div className="hero-tint" aria-hidden="true"/>
      <div className="hero-noise" aria-hidden="true"/>
      <div className="content-wrap hero-content">
        <div className="hero-text">
          <div className="eyebrow hero-eyebrow"><span className="star-sigil">✦</span> UM PORTFÓLIO DE IDEIAS E HISTÓRIAS <span className="hairline"/></div>
          <p className="hello">Olá, eu sou <span>Henrique Machado</span></p>
          <h1>Entre linhas de <em>código</em> e mundos por <em>imaginar.</em></h1>
          <p className="hero-summary">Técnico em Informática e desenvolvedor Full Stack, com ênfase em Back-end. Gosto de criar experiências que unem tecnologia, criatividade e um toque de fantasia.</p>
          <div className="hero-actions"><Link className="button button-primary" href="#projetos">Conhecer meus projetos <Icon name="arrow"/></Link><Link className="button button-quiet" href="#sobre">Um pouco sobre mim <Icon name="arrow" size={16}/></Link></div>
          <div className="hero-availability"><span className="availability-dot"/> Em busca de oportunidades remotas em tecnologia</div>
        </div>
      </div>
      <a className="hero-scroll" href="#projetos" aria-label="Ir até os projetos"><span>DESLIZE PARA EXPLORAR</span><span className="hero-scroll-line"/></a>
    </section>


    <section id="projetos" className="section projects-section content-wrap">
      <div className="stack-line"><div className="stack-line-content"><span>O QUE EU GOSTO DE CONSTRUIR</span><span>Interfaces & experiências</span><span className="stack-dot">✦</span><span>Jogos & narrativas</span><span className="stack-dot">✦</span><span>Soluções reais</span></div></div>
      <div className="section-top"><div><div className="eyebrow"><span className="star-sigil">✦</span> PROJETOS EM DESTAQUE / 01</div><h2>Ideias que ganharam <em>vida.</em></h2><p className="section-subtitle">Cada projeto é um novo desafio — e uma história diferente para contar.</p></div><Link className="text-link" href="/projetos">Ver todos os projetos <Icon name="arrow"/></Link></div>
      <FeaturedProjectMenu projects={featuredProjects} />
    </section>

    <section id="obras" className="section creative-section"><div className="content-wrap">
      <div className="section-top"><div><div className="eyebrow"><span className="star-sigil">✦</span> PARA ALÉM DO CÓDIGO / 02</div><h2>Também crio <em>histórias.</em></h2><p className="section-subtitle">Nem toda ideia nasce de uma linha de código. Explore as obras autorais e seus leitores digitais.</p></div></div>
      <CreativeLibrary />
    </div></section>

    <AboutProfile />

    <ContactSection />
  </main>;
}
