import manifest from "../../public/livros/impeto/livro.json";
import type { IconName } from "@/components/Icons";

// O manifesto JSON é a referência editorial; livro.js é gerado a partir dele.
export const impetoBook = manifest;
export const impetoChapters = manifest.chapters.filter(chapter => /^\d+ · /.test(chapter.title));

export type ImpetoResource = { title: string; description: string; icon: IconName; href: string | null; download?: boolean };
// Preencher href somente após adicionar e aprovar o arquivo correspondente.
export const impetoResources: ImpetoResource[] = [
  { title: "Livro em PDF", description: "Edição ilustrada de playtest, com 132 páginas, para leitura offline ou impressão.", icon: "book", href: "/livros/impeto/livro.pdf", download: true },
  { title: "O Farol Silencioso", description: "Aventura introdutória de 3 a 6 jogadores, com capa própria e quatro fichas fixas. Edição ilustrada de playtest.", icon: "compass", href: "/livros/farol-silencioso/index.html" },
  { title: "O Farol Silencioso — PDF", description: "Aventura independente para leitura offline.", icon: "book", href: "/livros/farol-silencioso/livro.pdf", download: true },
  { title: "Fichas introdutórias", description: "Ofensivo, Defensor, Controlador e Suporte.", icon: "users", href: "/livros/impeto/Fichas_Introdutorias.pdf", download: true },
  { title: "Ficha de personagem", description: "Modelo universal para registrar atributos, perícias e habilidades.", icon: "users", href: null, download: true },
  { title: "Referência rápida", description: "Resumo de consulta das regras para acompanhar as sessões.", icon: "dice", href: "/livros/impeto/Referencia_Rapida.pdf", download: true },
  { title: "Materiais para mestres", description: "Recursos complementares para preparar campanhas e encontros.", icon: "spark", href: "/livros/impeto/Materiais_para_Mestres.pdf", download: true },
];

// Inserir apenas relato aprovado pelo autor; a assinatura não é simulada.
export const impetoAuthorNote: string | null = null;

// Adicione as artes aprovadas em public/images/impeto/ e preencha src.
// Enquanto src for null, a página apresenta um espaço reservado sem URL fictícia.
export type ImpetoArtSlot = { src: string | null; label: string; alt: string };
export const impetoArtwork: Record<"reader" | "design" | "writing" | "editorial", ImpetoArtSlot> = {
  reader: { src: null, label: "Universos do Ímpeto", alt: "Ilustração panorâmica de diferentes universos de RPG" },
  design: { src: null, label: "Design do sistema", alt: "Ilustração conceitual do desenvolvimento das mecânicas do Ímpeto" },
  writing: { src: null, label: "Escrita e documentação", alt: "Ilustração conceitual da escrita e organização das regras" },
  editorial: { src: null, label: "Identidade editorial", alt: "Ilustração conceitual da produção visual do livro" },
};
