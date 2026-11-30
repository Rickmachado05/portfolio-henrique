"use client";

import { useEffect, useRef } from "react";
import { Icon } from "./Icons";
import { profile } from "@/data/profile";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      section.dataset.skyActive = String(entry.isIntersecting);
    }, { threshold: 0.2 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  const subject = "Contato pelo portfólio";
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subject)}`;
  const outlook = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(profile.email)}&subject=${encodeURIComponent(subject)}`;
  return <section ref={sectionRef} id="contato" className="section contact-section contact-night" aria-labelledby="contact-title">
    <div className="contact-sky" aria-hidden="true"><span className="contact-stars"/><span className="contact-twinkle"/><span className="contact-meteor meteor-one"/><span className="contact-meteor meteor-two"/></div>
    <div className="content-wrap contact-content">
      <div className="eyebrow"><span className="star-sigil">✦</span> VAMOS CONVERSAR? / 04</div>
      <h2 id="contact-title">Boas ideias ficam melhores <em>juntas.</em></h2>
      <p className="contact-description">Estou buscando oportunidades na área de tecnologia, especialmente em desenvolvimento de software Full Stack e Back-end. Se quiser conversar sobre um projeto, uma vaga ou uma ideia, vou gostar de ouvir.</p>
      <div className="contact-availability"><span className="availability-dot"/> Em busca de oportunidades remotas em tecnologia</div>
      <details className="contact-email-choice">
        <summary className="contact-email-toggle">
          <span className="contact-email"><Icon name="mail" size={18}/>{profile.email}<Icon name="chevron" className="contact-email-chevron" size={15}/></span>
          <span className="contact-email-hint">Escolha como enviar seu e-mail</span>
        </summary>
        <div className="contact-webmail" aria-label="Opções de envio de e-mail">
          <a href={gmail} target="_blank" rel="noopener noreferrer" aria-label="Escrever no Gmail (nova aba)">Gmail <Icon name="external" size={12}/></a>
          <span aria-hidden="true">·</span>
          <a href={outlook} target="_blank" rel="noopener noreferrer" aria-label="Escrever no Outlook (nova aba)">Outlook <Icon name="external" size={12}/></a>
          <span aria-hidden="true">·</span>
          <a href={mailto} title="Requer um aplicativo de e-mail configurado">Aplicativo de e-mail padrão <Icon name="mail" size={12}/></a>
        </div>
      </details>
      <div className="contact-socials"><a href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="github"/> GitHub <Icon name="external" size={12}/></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin"/> LinkedIn <Icon name="external" size={12}/></a></div>
    </div>
  </section>;
}
