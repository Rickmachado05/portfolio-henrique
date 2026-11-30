"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "./Icons";
import { LogoMark } from "./LogoMark";

const menu = [
  { href: "/#projetos", label: "Projetos" },
  { href: "/#sobre", label: "Sobre mim" },
  { href: "/#contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner content-wrap">
        <Link href="/" className="brand" aria-label="Henrique Machado — voltar para o início" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true"><LogoMark className="brand-mark-image" label="" /></span>
          <span className="brand-name"><strong>Henrique Machado</strong><small>DEV · CRIAÇÃO · HISTÓRIAS</small></span>
        </Link>
        <nav id="mobile-nav" className={`site-nav ${open ? "site-nav-open" : ""}`} aria-label="Navegação principal">
          {menu.map(({ href, label }) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        </nav>
        <button className="menu-toggle" type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-controls="mobile-nav" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} size={24}/></button>
      </div>
    </header>
  );
}
