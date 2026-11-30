import Image from "next/image";
import { Icon, type IconName } from "./Icons";
import { profile } from "@/data/profile";

const skills: { title: string; icon: IconName; theme: string; items: string[] }[] = [
  { title: "Desenvolvimento Full Stack", icon: "code", theme: "dev", items: ["JavaScript", "TypeScript", "HTML", "CSS", "React", "Next.js", "SQL", "SQLite", "Git", "Vercel"] },
  { title: "Criação e design", icon: "palette", theme: "creative", items: ["Game design", "Godot", "GDScript", "UI/UX", "Escrita criativa", "Worldbuilding"] },
  { title: "Competências interpessoais", icon: "users", theme: "people", items: ["Liderança", "Trabalho em equipe", "Comunicação", "Didática", "Resolução de problemas", "Aprendizado contínuo"] },
];
const interests: { name: string; icon: IconName }[] = [
  { name: "Café", icon: "coffee" }, { name: "Lo-fi", icon: "headphones" }, { name: "Céus estrelados", icon: "stars" },
  { name: "RPG", icon: "dice" }, { name: "Literatura", icon: "book" }, { name: "Jogos", icon: "gamepad" },
];

export function AboutProfile() {
  return <section id="sobre" className="section about-section profile-section content-wrap" aria-labelledby="profile-heading">
    <div className="profile-card">
      <div className="profile-photo-frame">
        <div className="profile-photo"><Image src="/images/henrique-perfil.webp" alt="Retrato de Henrique Machado Souza, com blusa roxa e jaqueta preta" width={1200} height={800} sizes="(max-width: 760px) 90vw, 480px" /></div>
        <span className="profile-photo-star" aria-hidden="true">✦</span>
      </div>
      <div className="profile-identity"><h3>{profile.name}</h3><p>Desenvolvedor Full Stack · Back-end</p><p className="profile-motto">Uma ideia de cada vez.</p></div>
      <div className="profile-socials" aria-label="Redes profissionais">
        <a href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="github" size={21}/><span>GitHub</span></a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={21}/><span>LinkedIn</span></a>
        <a href="/#contato"><Icon name="mail" size={21}/><span>E-mail</span></a>
      </div>
      <div className="profile-resume-options" aria-label="Currículos para download">
        <a className="profile-resume" href={profile.resumes.portfolio} download><Icon name="download"/> Baixar currículo <Icon name="arrow" size={16}/></a>
        <a className="profile-resume-ats" href={profile.resumes.ats} download><Icon name="download" size={15}/> Versão ATS (sem foto)</a>
      </div>
      <div className="profile-interests"><h4>Pequenas coisas que me inspiram</h4><ul>{interests.map(({ name, icon }) => <li key={name}><Icon name={icon} size={19}/><span>{name}</span></li>)}</ul></div>
      <section className="profile-recognition" aria-labelledby="recognition-title">
        <h4 id="recognition-title">Reconhecimento, monitoria e voluntariado</h4>
        <div className="profile-recognition-item"><Icon name="trophy" size={21}/><div><strong>Colega pra Toda Hora</strong><p>Projeto Transforme-se · Premiação por escolha do público, durante minha formação como aluno.</p></div></div>
        <div className="profile-recognition-item"><Icon name="book" size={21}/><div><strong>Monitoria de reforço</strong><p>Apoio a alunos em aulas de manutenção de computadores, redes e programação, com JavaScript e SQLite.</p></div></div>
        <div className="profile-recognition-item"><Icon name="presentation" size={21}/><div><strong>Mentoria e voluntariado</strong><p>Serasa · Mentor em palestras voluntárias durante minha experiência como jovem aprendiz.</p></div></div>
      </section>
    </div>
    <div className="about-text profile-text">
      <div className="eyebrow"><span className="star-sigil">✦</span> UM POUCO SOBRE MIM / 03</div>
      <h2 id="profile-heading">Curiosidade é o que me <em>move.</em></h2>
      <div className="profile-bio">
        <p>Sou técnico em Informática e desenvolvedor Full Stack, com maior domínio em Back-end, lógica de programação e bancos de dados. Gosto de aprender construindo e encontro na tecnologia uma maneira de unir lógica, criatividade e imaginação.</p>
        <p>Meu interesse vai além da programação. Também me dedico ao desenvolvimento de jogos, à criação de sistemas de RPG, à literatura e a projetos educacionais. Acredito que cada projeto é uma oportunidade de aprender, experimentar e compartilhar conhecimento.</p>
        <p>Entre códigos, histórias, uma boa xícara de café e céus estrelados, sigo transformando ideias em realidade, sempre buscando evoluir como profissional e como pessoa.</p>
      </div>
      <p className="profile-language">Português nativo · Inglês intermediário</p>
      <div className="profile-skills" aria-label="Competências">{skills.map(group => <div key={group.theme} className={`profile-skill-group profile-skill-${group.theme}`}><h3><Icon name={group.icon} size={19}/>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>
    </div>
  </section>;
}
