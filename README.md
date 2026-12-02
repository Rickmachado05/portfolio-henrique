# Portfólio profissional — Henrique Machado Souza | v1.0

Portfólio pessoal de desenvolvedor Full Stack com ênfase em Back-end, com projetos de software, jogos, RPG, literatura e educação. Aplicação Next.js (App Router), React e TypeScript, com leitores independentes em HTML, CSS e JavaScript.

[Acessar portfólio online](https://portfolio-henrique-pi.vercel.app/) · [Ímpeto RPG](https://portfolio-henrique-pi.vercel.app/projetos/impeto-rpg) · [Biblioteca autoral](https://portfolio-henrique-pi.vercel.app/#obras)

## Executar localmente

Requisitos: Node.js 20 ou 22 LTS e npm. Clone o repositório e execute os comandos na raiz:

```sh
git clone https://github.com/Rickmachado05/portfolio-henrique.git
cd portfolio-henrique
```

```sh
npm ci
npm run dev
```

Abra http://localhost:3000. Para validar a tipagem e a compilação de produção:

```sh
npm run typecheck
npm run build
npm start
```

Encerre o servidor com Ctrl+C. O repositório contém o código, mídias, currículos, demonstrações e leitores na pasta `public`. `node_modules`, `.next` e caches são regenerados localmente. Para publicação na Vercel, use a raiz que contém `package.json`.

## Estrutura

- `src/app/`: páginas Next.js, layout global e estilos.
- `src/components/`: biblioteca autoral, navegação e estudos de caso.
- `src/data/projects.ts`: dados, status, links e mídias dos projetos.
- `src/data/profile.ts`: GitHub, LinkedIn, contato e currículos.
- `public/`: imagens, vídeos, currículos, downloads e leitores estáticos.
- `scripts/atualizar_livro.py`: utilitário de atualização das páginas do Ímpeto.
- `CHANGELOG.md` e `TESTES.md`: histórico e roteiro de homologação.

## Biblioteca autoral

A seção `/#obras` mantém o carrossel de Ímpeto RPG, Laços de Esperança e Mind About Me. Cada obra mantém sua página; os livros têm também atalhos diretos para leitura. Ambos utilizam o favicon original do portfólio (`/favicon.svg`).

| Obra | Página | Leitor |
| --- | --- | --- |
| Ímpeto RPG 1.0 | `/projetos/impeto-rpg` | `/livros/impeto/index.html` |
| Laços de Esperança | `/projetos/lacos-de-esperanca` | `/lacos-de-esperanca/leitor/index.html` |
| Mind About Me | `/projetos/mind-about-me` | Animação e palestra na página do projeto |

### Ímpeto RPG 1.0

A página da obra reúne apresentação, pilares do sistema, experiência de leitura, materiais, bastidores, relato do autor e créditos. A edição de playtest contém 132 páginas WebP, sem lombada, contracapa ou páginas artificiais. O leitor conserva seus controles de página única/dupla, teclado, toque, sumário, zoom, marcadores, progresso e retomada no mesmo navegador. Os 11 capítulos começam à esquerda no modo duplo, sem modificar as 132 páginas originais. O sumário permanece dentro do leitor; os atalhos por `?pagina=N` continuam funcionando, embora a página da obra não repita a lista de capítulos.

A identificação editorial está concentrada na ficha da obra e no cabeçalho do leitor. O aviso original impresso nas páginas não foi alterado. As páginas são imagens: ainda não há transcrição integral acessível ou pesquisa de texto.

#### Manutenção da apresentação e dos materiais

- `src/data/impeto.ts`: `impetoAuthorNote` contém o relato pessoal do autor (parágrafos separados por linhas em branco). Os seis cards de `impetoResources` disponibilizam o livro, a aventura (leitor e PDF), fichas introdutórias, ficha universal (preenchível e para impressão), referência rápida e materiais para mestres. Os materiais ficam em `public/livros/`.
- `src/data/projects.ts`: descrições da obra e capa oficial; `src/components/ImpetoProject.tsx`: seis pilares, experiência de leitura, etapas do processo e créditos.
- `src/data/impeto.ts`: em `impetoArtwork`, estão configuradas as quatro artes aprovadas (universos, design do sistema, escrita e documentação, identidade editorial). Os PNGs originais ficam em `public/images/impeto/` e são servidos com otimização responsiva pelo Next Image. Proporções recomendadas: 16:9 para a experiência de leitura e 2,15:1 para as três etapas de criação. A biblioteca permanece com a capa oficial; nenhuma página do miolo é usada na divulgação.
- `public/livros/impeto/livro.json`: fonte do total de páginas, títulos do sumário e identificação editorial. Depois de editar o JSON, execute `python scripts/atualizar_livro.py --manifest-only` para gerar `livro.js` para o leitor estático. A página Next.js lê o JSON diretamente.

#### Atualizar o livro quando estiver pronto

```sh
pip install pymupdf pillow
python scripts/atualizar_livro.py "caminho/do/livro-final.pdf"
```

O script gera as páginas WebP, sincroniza o total, os manifestos e a capa do portfólio. Após a conversão, revise o sumário e a identificação em `livro.json`, sincronize novamente com `--manifest-only`, atualize o status e a nota de edição em `projects.ts`, confira a capa, os espaços de arte, os créditos e o conteúdo dos pilares, e adicione o PDF aprovado à seção de materiais. Caso a paginação mude significativamente, revise o identificador `id` do manifesto para evitar a retomada em posições antigas. Antes de publicar, confirme a autorização de distribuição.

### Laços de Esperança

Leitor 3D original, PDF de 114 páginas, 31 pranchas conceituais, controles de leitura, bastidores e depoimento preservados. O leitor permanece com o favicon compartilhado do portfólio.

## Links e documentação profissional

- [Perfil GitHub](https://github.com/Rickmachado05) e [LinkedIn](https://www.linkedin.com/in/henrique-machado-782146297/).
- [Portal do Mestre](https://portal-do-mestre.vercel.app/): [repositório](https://github.com/Rickmachado05/portal-do-mestre), [arquitetura](https://github.com/Rickmachado05/portal-do-mestre/blob/main/docs/arquitetura.md) e [processo de desenvolvimento](https://github.com/Rickmachado05/portal-do-mestre/blob/main/docs/processo-de-desenvolvimento.md).
- Gestão Rural: [repositório original da equipe](https://github.com/SamuelPorcel/gestao-rural), [estudo de caso técnico](https://github.com/Rickmachado05/Rickmachado05/blob/main/docs/gestao-rural.md) e [histórico de contribuidores](https://github.com/SamuelPorcel/gestao-rural/graphs/contributors).
- [Hexatombe: Avatar](https://hexatombe-avatar.vercel.app/): [repositório](https://github.com/Rickmachado05/hexatombe-avatar), [arquitetura](https://github.com/Rickmachado05/hexatombe-avatar/blob/main/docs/arquitetura.md) e [motor de regras](https://github.com/Rickmachado05/hexatombe-avatar/blob/main/docs/motor-de-regras.md).

O Portal do Mestre surgiu da ideia do gerador de fichas Hexatombe: Avatar, mas os projetos são independentes. A documentação diferencia contribuições autorais e coletivas e o desenvolvimento assistido por IA. O portfólio está publicado na Vercel em [portfolio-henrique-pi.vercel.app](https://portfolio-henrique-pi.vercel.app/). A branch `main` é a base das publicações.

## Validação

Consulte `TESTES.md` para a homologação da versão. Para repetir a validação da lógica do leitor em DOM simulado, execute `node scripts/testar_leitor_impeto.cjs` na raiz; não substitui o teste visual. Os leitores são servidos diretamente a partir de `public/` e não exigem dependências adicionais. Para testar apenas os leitores, `python -m http.server 8000 --directory public` e abra as rotas dos leitores em `http://localhost:8000`; os retornos às páginas Next.js só funcionam no servidor do portfólio.

### O Farol Silencioso

A aventura independente está em `/livros/farol-silencioso/index.html`, com capa própria e 29 páginas internas (30 no leitor, sem a abertura repetida do capítulo 10). O PDF independente original permanece com 31 páginas. Os PDFs estão disponíveis em `/livros/impeto/livro.pdf` e `/livros/farol-silencioso/livro.pdf`. Esta edição ilustrada permanece um playtest.

### Ficha universal do Ímpeto

Em `/livros/impeto/Ficha_Universal_Preenchivel.pdf` (formulário editável, 174 campos) e `/livros/impeto/Ficha_Universal_Impressao.pdf` (modelo econômico para impressão). Seis páginas A4, valores livres e espaços reproduzíveis. Gerar novamente com `node scripts/gerar_ficha_impeto.cjs`. A ficha não calcula os orçamentos automaticamente.

### Leitura em dispositivos móveis

Os três leitores ajustam o tamanho da página ao espaço real disponível, preservando os controles de navegação. Em telas pequenas, Ímpeto e O Farol Silencioso abrem em página única; deslize horizontalmente para folhear, use a pinça para ampliar até 400% e arraste a página ampliada para ler. Laços de Esperança mantém a exposição 3D e permite alternar a disposição das páginas. Teste em aparelhos reais antes de considerar a homologação móvel concluída.

### Capa oficial do Ímpeto

A capa oficial está em `public/images/impeto-capa-oficial.png`. A página do projeto, a biblioteca, os cards e os metadados usam esse arquivo; o leitor usa a propriedade `cover` do manifesto. `npm run build` executa `scripts/atualizar_capa_impeto.cjs` antes da compilação para aplicar a capa à primeira página de `public/livros/impeto/livro.pdf` sem alterar sua contagem de páginas. O script também pode ser executado manualmente com `node scripts/atualizar_capa_impeto.cjs` após `npm ci`. As cópias WebP antigas permanecem apenas para compatibilidade com arquivos anteriores; não são utilizadas pela interface atual.
