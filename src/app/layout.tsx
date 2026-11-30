import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Henrique Machado — Desenvolvimento & Criação", template: "%s | Henrique Machado" },
  description: "Portfólio pessoal de Henrique Machado: desenvolvimento web, jogos, RPG, projetos educativos e experiências interativas.",
  applicationName: "Portfólio Henrique Machado",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: ["/favicon.svg"],
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "Henrique Machado — Desenvolvimento & Criação",
    description: "Código, histórias e um pouco de imaginação.",
    images: [{ url: "/images/hero-lofi.webp", width: 1671, height: 941, alt: "Estúdio lo-fi ilustrado de Henrique Machado com seu gato" }],
  },
};

export const viewport: Viewport = { themeColor: "#100e1a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body><a className="skip-link" href="#conteudo">Pular para conteúdo</a><Header />{children}<Footer /></body></html>;
}
