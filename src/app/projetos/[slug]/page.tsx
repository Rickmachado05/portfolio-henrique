import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icons";
import { MediaGallery } from "@/components/MediaGallery";
import { PortalProject } from "@/components/PortalProject";
import { HexatombeProject } from "@/components/HexatombeProject";
import { ArcanaProject } from "@/components/ArcanaProject";
import { ImpetoProject } from "@/components/ImpetoProject";
import { LacosProject } from "@/components/LacosProject";
import { MindProject } from "@/components/MindProject";
import { RuralProject } from "@/components/RuralProject";
import { projectBySlug, projects } from "@/data/projects";

type Params = Promise<{ slug: string }>;
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return { title: "Projeto não encontrado" };
  return { title: project.title, description: project.summary, openGraph: { images: [project.image] } };
}
export default async function ProjectDetail({ params }: { params: Params }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();
  const index = projects.findIndex(p => p.slug === slug);
  const nextProject = projects[(index + 1) % projects.length];
  if (slug === "portal-do-mestre") return <PortalProject project={project} nextProject={nextProject} />;
  if (slug === "gestao-rural") return <RuralProject project={project} nextProject={nextProject} />;
  if (slug === "hexatombe-avatar") return <HexatombeProject project={project} nextProject={nextProject} />;
  if (slug === "arcana-survivor") return <ArcanaProject project={project} nextProject={nextProject} />;
  if (slug === "impeto-rpg") return <ImpetoProject project={project} nextProject={nextProject} />;
  if (slug === "lacos-de-esperanca") return <LacosProject project={project} nextProject={nextProject} />;
  if (slug === "mind-about-me") return <MindProject project={project} />;
  return <main id="conteudo" className="case-page"><div className="content-wrap">
    <Link className="button button-quiet case-back" href="/projetos"><Icon name="arrow" size={16}/> Todos os projetos</Link>
    <div className="case-heading"><span className="eyebrow"><span className="star-sigil">✦</span> {project.kicker}</span><h1>{project.title}</h1><p>{project.summary}</p><div className="case-tags"><span className="status-pill"><span className="status-dot"/>{project.status}</span><span>{project.category}</span></div></div>
    <div className={`case-cover ${project.category === "Literatura" || project.slug === "impeto-rpg" ? "case-cover-literary" : project.slug === "mind-about-me" ? "case-cover-mind" : ""}`}><Image src={project.image} alt={project.conceptArtAlt || `Imagem representativa do projeto ${project.title}`} fill priority sizes="(max-width: 800px) 100vw, 1150px" style={{ objectPosition: project.imageFocus || "center" }} />{project.conceptArtAlt && <span className="featured-art-caption">ARTE CONCEITUAL</span>}</div>
    <div className="case-content">
      <aside className="case-aside"><div className="aside-block"><h3>MINHA PARTICIPAÇÃO</h3><p>{project.role}</p></div><div className="aside-block"><h3>TECNOLOGIAS & ÁREAS</h3><div className="about-chips">{project.stack.map(s => <span key={s}>{s}</span>)}</div></div>{project.links.length>0 && <div className="aside-block"><h3>LINKS DO PROJETO</h3><div className="aside-links">{project.links.map(link=><a key={link.href} href={link.href} className="button button-quiet case-resource" target="_blank" rel="noreferrer noopener">{link.label}<Icon name="external" size={16}/></a>)}</div></div>}</aside>
      <div className="case-main"><div className="case-intro"><span className="eyebrow">O PROJETO</span><h2>Do conceito à <em>experiência.</em></h2><p>{project.description}</p></div><div className="case-two-col"><div><h3>O que eu queria resolver</h3><ul>{project.objectives.map(o => <li key={o}>{o}</li>)}</ul></div><div><h3>O que foi desenvolvido</h3><ul>{project.features.map(f => <li key={f}>{f}</li>)}</ul></div></div></div>
    </div>
    <section className="case-media-section"><div className="eyebrow"><span className="star-sigil">✦</span> POR DENTRO DO PROJETO</div><h2>Um olhar mais <em>de perto.</em></h2><MediaGallery items={project.media}/>{project.note && <div className="case-note"><strong>Nota sobre esta demonstração</strong><p>{project.note}</p></div>}</section>
    <Link href={`/projetos/${nextProject.slug}`} className="next-case"><span>PRÓXIMO PROJETO</span><strong>{nextProject.shortName}</strong><Icon name="arrow" size={30}/></Link>
  </div></main>;
}
