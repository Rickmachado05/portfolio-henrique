# Portfólio profissional — Henrique Machado Souza

![Identidade visual do portfólio: estúdio lo-fi noturno](public/images/hero-lofi.webp)

**Desenvolvimento Full Stack com ênfase em Back-end, tecnologia e criação autoral.**

[![Versão](https://img.shields.io/badge/versão-1.16.16-74549e)](https://portfolio-henrique-pi.vercel.app/) [![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)](https://nextjs.org/) [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://portfolio-henrique-pi.vercel.app/)

[**Acessar portfólio**](https://portfolio-henrique-pi.vercel.app/) · [Todos os projetos](https://portfolio-henrique-pi.vercel.app/projetos) · [Biblioteca autoral](https://portfolio-henrique-pi.vercel.app/#obras) · [Documentação técnica](#documentação-técnica)

## Sobre

Aplicação web que apresenta minha trajetória como desenvolvedor e criador. O projeto reúne estudos de caso técnicos, demonstrações de software, jogos, materiais educativos e livros ilustrados, com uma identidade visual inspirada em ambientes lo-fi e fantasia.

O objetivo é mostrar não apenas os resultados dos projetos, mas também sua origem, as decisões tomadas durante o desenvolvimento e minha participação em cada trabalho. Os aplicativos apresentados possuem seus próprios repositórios e ambientes de execução; o portfólio é uma aplicação independente.

**Status:** publicado na Vercel · versão de referência 1.16.16. Os livros e projetos preservam seus próprios estados de desenvolvimento e publicação.

## Funcionalidades

| Recurso | Descrição |
| --- | --- |
| Vitrine de projetos | Seleção interativa de trabalhos, catálogo filtrável e páginas de estudos de caso |
| Biblioteca autoral | Carrossel de obras, capas oficiais e acesso direto aos leitores |
| Leitores digitais | Paginação, sumário, zoom, gestos de toque e retomada local de leitura |
| Ímpeto RPG | Livro de regras de 132 páginas, aventura independente, materiais e fichas PDF |
| Laços de Esperança | Exposição 3D, folheamento animado, modo texto e galeria de arte conceitual |
| Perfil profissional | Competências, monitoria, experiências, reconhecimentos e currículos para download |
| Contato | Links para redes profissionais e abertura de e-mail, sem formulário de coleta de dados |

## Projetos apresentados

| Projeto | Área e proposta | Acesso |
| --- | --- | --- |
| Portal do Mestre | Software: gerenciamento de campanhas e mesas virtuais 2D/3D | [Estudo de caso](https://portfolio-henrique-pi.vercel.app/projetos/portal-do-mestre) · [GitHub](https://github.com/Rickmachado05/portal-do-mestre) |
| Gestão Rural | Software colaborativo: gestão, banco de dados e importação de PDF | [Estudo de caso](https://portfolio-henrique-pi.vercel.app/projetos/gestao-rural) · [Repositório da equipe](https://github.com/SamuelPorcel/gestao-rural) |
| Hexatombe: Avatar | Criador de fichas e motor de regras | [Estudo de caso](https://portfolio-henrique-pi.vercel.app/projetos/hexatombe-avatar) · [GitHub](https://github.com/Rickmachado05/hexatombe-avatar) |
| ArcanaSurvivor | Protótipo de jogo em Godot; desenvolvimento pausado | [Estudo de caso](https://portfolio-henrique-pi.vercel.app/projetos/arcana-survivor) |
| Ímpeto RPG | Design de sistemas, escrita técnica e edição ilustrada de playtest | [Conhecer a obra](https://portfolio-henrique-pi.vercel.app/projetos/impeto-rpg) |
| Laços de Esperança | Literatura de fantasia, worldbuilding e direção editorial | [Conhecer a obra](https://portfolio-henrique-pi.vercel.app/projetos/lacos-de-esperanca) |
| Mind About Me | Projeto social do SENAC: animação e palestras educativas | [Conhecer o projeto](https://portfolio-henrique-pi.vercel.app/projetos/mind-about-me) |

## Biblioteca digital

| Ímpeto RPG 1.0 | Laços de Esperança |
| :---: | :---: |
| <img src="public/images/impeto-capa-oficial.png" alt="Capa oficial do Ímpeto RPG" width="220"> | <img src="public/images/lacos-capa.webp" alt="Capa de Laços de Esperança" width="220"> |
| [Leitura online](https://portfolio-henrique-pi.vercel.app/livros/impeto/index.html) · [PDF](https://portfolio-henrique-pi.vercel.app/livros/impeto/livro.pdf) | [Leitura 3D](https://portfolio-henrique-pi.vercel.app/lacos-de-esperanca/leitor/index.html) · [PDF](https://portfolio-henrique-pi.vercel.app/lacos-de-esperanca/leitor/livro.pdf) |

O Ímpeto reúne 11 capítulos, 132 páginas ilustradas e recursos de apoio à criação de personagens e campanhas. A aventura [O Farol Silencioso](https://portfolio-henrique-pi.vercel.app/livros/farol-silencioso/index.html) possui leitor independente de 30 páginas e [PDF de 31 páginas](https://portfolio-henrique-pi.vercel.app/livros/farol-silencioso/livro.pdf). A diferença é a abertura de capítulo redundante, removida apenas do leitor independente. A ficha universal é disponibilizada em [PDF preenchível](https://portfolio-henrique-pi.vercel.app/livros/impeto/Ficha_Universal_Preenchivel.pdf) e [versão para impressão](https://portfolio-henrique-pi.vercel.app/livros/impeto/Ficha_Universal_Impressao.pdf).

Laços de Esperança possui PDF de 114 páginas, leitor com representação de um livro físico e 31 pranchas conceituais na apresentação da obra.

## Tecnologias

| Tecnologia | Responsabilidade |
| --- | --- |
| Next.js (App Router) | Rotas, renderização e compilação de produção |
| React e TypeScript | Componentes, tipagem, dados de projetos e interações |
| HTML, CSS e JavaScript | Leitores estáticos independentes e animações CSS 3D |
| localStorage | Progresso, marcadores e preferências locais dos leitores |
| pdf-lib | Sincronização da capa oficial do PDF do Ímpeto no build |
| Node.js | Scripts de preparação de materiais e testes simulados |
| Python, PyMuPDF e Pillow | Ferramentas opcionais de atualização editorial |
| Git, GitHub e Vercel | Versionamento e publicação |

Não há banco de dados, autenticação ou servidor de jogos próprio neste portfólio. A lógica de Back-end e multiplayer dos projetos apresentados está em seus respectivos repositórios.

## Executar localmente

Requisitos: Node.js 20 ou 22 LTS e npm.

```bash
git clone https://github.com/Rickmachado05/portfolio-henrique.git
cd portfolio-henrique
npm ci
npm run dev
```

Abra http://localhost:3000. Para preparar e verificar a versão de produção:

```bash
npm run typecheck
node scripts/testar_leitor_impeto.cjs
npm run build
npm start
```

O build executa automaticamente a sincronização da capa do PDF do Ímpeto antes de compilar o Next.js. O repositório contém mídias, livros e demonstrações de tamanho significativo; não é necessário copiar uma pasta externa.

## Estrutura

```text
src/
  app/              Rotas, layout e estilos globais
  components/       Componentes e estudos de caso
  data/             Catálogo, materiais e perfil
public/
  images/           Identidade visual e imagens
  docs/             Currículos e documentos
  livros/           Ímpeto RPG e O Farol Silencioso
  lacos-de-esperanca/leitor/
scripts/            Manutenção editorial e testes
docs/               Documentação técnica
```

## Documentação técnica

| Documento | Conteúdo |
| --- | --- |
| [Arquitetura](docs/arquitetura.md) | Rotas, componentes, dados, renderização e persistência |
| [Processo de desenvolvimento](docs/processo-de-desenvolvimento.md) | Requisitos, decisões, iterações e assistência por IA |
| [Leitores digitais](docs/leitores-digitais.md) | Paginação, gestos, manifestos, PDFs e manutenção |
| [Publicação e manutenção](docs/publicacao-e-manutencao.md) | Instalação, build, atualização e Vercel |
| [Validação](TESTES.md) | Checklist atual e registros históricos |
| [Histórico de versões](CHANGELOG.md) | Evolução das funcionalidades |

## Desenvolvimento assistido por IA

O desenvolvimento foi realizado de forma incremental com assistência de inteligência artificial na implementação, depuração, documentação e produção de recursos visuais. Minha atuação envolveu definir objetivos, requisitos, identidade visual, conteúdo, prioridades, testar as versões no navegador e orientar as correções. Os estudos de caso distinguem minha participação autoral e colaborativa; as obras apresentam seus próprios créditos.

## Direitos e contato

A disponibilidade pública deste repositório e o acesso gratuito aos livros não representam uma autorização geral de reutilização ou redistribuição. Não há uma licença geral definida para o conjunto do código e dos materiais. Obras e recursos de terceiros conservam seus respectivos créditos e termos.

**Henrique Machado Souza** · [Portfólio](https://portfolio-henrique-pi.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/henrique-machado-782146297/) · [GitHub](https://github.com/Rickmachado05)
