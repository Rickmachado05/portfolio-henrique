import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { ProjectFilters } from "@/components/ProjectFilters";

export const metadata: Metadata = { title: "Projetos", description: "Uma coleção de projetos em software, jogos, RPG, literatura e educação criados por Henrique Machado." };

export default function ProjectsPage() {
  return <main id="conteudo" className="subpage archive-page">
    <div className="content-wrap">
      <Link href="/" className="button button-quiet archive-back"><Icon name="arrow" size={16}/> Voltar ao início</Link>
      <div className="listing-heading">
        <span className="eyebrow"><span className="star-sigil">✦</span> ARQUIVO DE PROJETOS</span>
        <h1>Um universo de <em>possibilidades.</em></h1>
        <p>Explore minhas criações, experiências e projetos autorais.</p>
      </div>
      <ProjectFilters/>
    </div>
  </main>;
}
