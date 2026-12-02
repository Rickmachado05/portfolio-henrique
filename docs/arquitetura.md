# Arquitetura do portfólio

## Visão geral

Aplicação Next.js com App Router, React e TypeScript. As páginas públicas de apresentação são geradas a partir de um catálogo local. Os leitores de livros são aplicações estáticas independentes servidas pela mesma origem. Não há uma API de negócio, banco de dados ou sistema de contas próprio do portfólio.

```mermaid
flowchart TD
    G[GitHub / main] --> B[Build na Vercel]
    B --> P[Prebuild: sincronização do PDF do Ímpeto]
    P --> N[Next.js: páginas de apresentação]
    P --> A[Arquivos públicos]
    D[src/data] --> N
    N --> H[Página inicial e catálogo]
    N --> C[Estudos de caso por slug]
    H --> R[Leitores HTML CSS JS]
    C --> R
    A --> R
    R --> L[(localStorage do navegador)]
    A --> F[Downloads e mídias]
```

## Rotas e componentes

| Caminho | Implementação |
| --- | --- |
| / | `src/app/page.tsx`: hero, vitrine, biblioteca, perfil e contato |
| /projetos | Catálogo com filtros em `ProjectFilters.tsx` |
| /projetos/[slug] | `generateStaticParams` e componentes especializados por projeto; metadados provenientes do catálogo |
| /livros/impeto/index.html | Leitor do livro de regras |
| /livros/farol-silencioso/index.html | Leitor da aventura |
| /lacos-de-esperanca/leitor/index.html | Exposição e leitor tridimensional em CSS |

O layout raiz reúne cabeçalho, rodapé, metadados e estilos. As interações dos filtros, carrossel, mídia e contato são componentes clientes. O catálogo é usado tanto na vitrine como no arquivo de projetos, nos estudos de caso e na biblioteca, evitando duplicação de dados essenciais.

## Modelo de conteúdo

- `src/data/projects.ts`: slug, título, categoria, coleção, status, descrição, responsabilidade, tecnologias, mídia e links dos sete projetos.
- `src/data/impeto.ts`: recursos de jogo, quatro artes de apresentação, capítulos provenientes do manifesto e relato pessoal do autor.
- `src/data/lacosArt.ts`: catálogo de arte conceitual.
- `src/data/profile.ts`: identidade, redes profissionais e caminhos dos currículos.

A imagem oficial do Ímpeto é centralizada em `public/images/impeto-capa-oficial.png`. O catálogo utiliza esse caminho e o manifesto do leitor aponta para o mesmo recurso. Next Image otimiza imagens utilizadas pelos componentes quando aplicável.

## Leitores e persistência

Ímpeto e Farol compartilham a estratégia de manifesto e imagens paginadas. Laços usa um manifesto com informações de páginas e textos, além de camadas de capa, guardas e animação de folheamento. A persistência ocorre em localStorage; não há sincronização entre dispositivos. Consulte [Leitores digitais](leitores-digitais.md).

## Infraestrutura, segurança e limites

- A branch main alimenta a publicação na Vercel. O script prebuild atualiza localmente a primeira página do PDF do Ímpeto, valida a contagem e falha se houver inconsistência.
- O contato usa links para serviços de e-mail; o código inspecionado não implementa um formulário com armazenamento próprio.
- Os arquivos públicos são acessíveis diretamente. Nunca adicionar segredos, credenciais, dados privados ou documentos sem autorização a public/.
- A superfície de dependências deve ser revisada periodicamente. Não se declara auditoria de segurança completa.
- Mídias grandes afetam o tamanho do clone e dos downloads. O leitor carrega páginas conforme navegação, com pré-carregamento próximo da posição atual.
- Não confundir geração estática das páginas com ausência total de JavaScript: os componentes interativos e leitores dependem do navegador.

[README](../README.md) · [Publicação](publicacao-e-manutencao.md)
