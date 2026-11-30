import manifest from "../../public/livros/impeto/livro.json";
import type { IconName } from "@/components/Icons";

// O manifesto JSON é a referência editorial; livro.js é gerado a partir dele.
export const impetoBook = manifest;
export const impetoChapters = manifest.chapters.filter(chapter => /^\d+ · /.test(chapter.title));

export type ImpetoResource = { title: string; description: string; icon: IconName; href: string | null; download?: boolean; pdfHref?: string; hrefLabel?: string; pdfLabel?: string };
// Preencher href somente após adicionar e aprovar o arquivo correspondente.
export const impetoResources: ImpetoResource[] = [
  { title: "Livro em PDF", description: "Edição ilustrada de playtest, com 132 páginas, para leitura offline ou impressão.", icon: "book", href: "/livros/impeto/livro.pdf", download: true },
  { title: "O Farol Silencioso", description: "Aventura introdutória ilustrada para 3 a 6 jogadores, com capa própria e quatro fichas fixas. Leitor online com 30 páginas; PDF com 31 páginas. Edição de playtest.", icon: "compass", href: "/livros/farol-silencioso/index.html", pdfHref: "/livros/farol-silencioso/livro.pdf" },
  { title: "Fichas introdutórias", description: "Ofensivo, Defensor, Controlador e Suporte.", icon: "users", href: "/livros/impeto/Fichas_Introdutorias.pdf", download: true },
  { title: "Ficha de personagem", description: "Modelo universal em branco, com seis páginas para registrar atributos, perícias, habilidades, equipamentos e evolução. Adaptável à sua campanha.", icon: "users", href: "/livros/impeto/Ficha_Universal_Preenchivel.pdf", download: true, hrefLabel: "PDF preenchível", pdfHref: "/livros/impeto/Ficha_Universal_Impressao.pdf", pdfLabel: "Versão para impressão" },
  { title: "Referência rápida", description: "Resumo de consulta das regras para acompanhar as sessões.", icon: "dice", href: "/livros/impeto/Referencia_Rapida.pdf", download: true },
  { title: "Materiais para mestres", description: "Recursos complementares para preparar campanhas e encontros.", icon: "spark", href: "/livros/impeto/Materiais_para_Mestres.pdf", download: true },
];

// Inserir apenas relato aprovado pelo autor; a assinatura não é simulada.
export const impetoAuthorNote: string | null = "Minha paixão pelo RPG de mesa começou ainda na época da escola, quando participava de um clube de RPG com meus amigos. Nós nos reuníamos para jogar card games e RPGs de mesa, compartilhar experiências e ensinar outros jogadores, desde os conceitos mais básicos até as mecânicas mais avançadas.\n\nAnos depois, surgiu a vontade de criar um sistema que acompanhasse minha criatividade e a quantidade de ideias que tinha para diferentes universos, histórias e personagens, sem precisar recorrer a um novo sistema a cada aventura.\n\nAo mesmo tempo, queria desenvolver algo que acolhesse tanto jogadores iniciantes quanto veteranos, permitindo que todos pudessem aproveitar uma mesa de RPG, independentemente de sua experiência.\n\nO que começou como a criação de um sistema de regras acabou se transformando em um projeto também dedicado a ensinar pessoas a construir histórias, desenvolver personagens e dar vida aos seus próprios mundos. Com o Ímpeto, quero oferecer a liberdade de explorar a imaginação e viver novas aventuras por meio de um sistema simples, flexível e divertido.";

// Artes aprovadas do Ímpeto; os PNGs originais são otimizados pelo Next Image.
export type ImpetoArtSlot = { src: string; label: string; alt: string };
export const impetoArtwork: Record<"reader" | "design" | "writing" | "editorial", ImpetoArtSlot> = {
  reader: { src: "/images/impeto/impeto-universos.png", label: "Universos do Ímpeto", alt: "Ilustração panorâmica de diferentes universos de RPG" },
  design: { src: "/images/impeto/impeto-design-sistema.png", label: "Design do sistema", alt: "Ilustração conceitual do desenvolvimento das mecânicas do Ímpeto" },
  writing: { src: "/images/impeto/impeto-escrita-documentacao.png", label: "Escrita e documentação", alt: "Ilustração conceitual da escrita e organização das regras" },
  editorial: { src: "/images/impeto/impeto-identidade-editorial.png", label: "Identidade editorial", alt: "Ilustração conceitual da produção visual do livro" },
};
