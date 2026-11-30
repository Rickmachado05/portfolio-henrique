import Link from "next/link";
import { Icon } from "./Icons";
import { LogoMark } from "./LogoMark";
import { profile } from "@/data/profile";

export function Footer() {
  return <footer className="site-footer"><div className="content-wrap footer-inner">
    <div><span className="footer-sign"><LogoMark className="footer-logo" label="" /> Henrique Machado</span><p>Feito com código, café e um pouco de imaginação.</p></div>
    <div className="footer-links"><Link href="/#inicio" className="footer-back-top"><Icon name="up" size={14}/> Voltar ao início</Link><Link href="/projetos">Projetos</Link><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <Icon name="external" size={13}/></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Icon name="external" size={13}/></a><a href="/#contato">E-mail <Icon name="external" size={13}/></a></div>
    <span className="footer-small">© {new Date().getFullYear()} · Portfólio em evolução</span>
  </div></footer>;
}
