# Processo de desenvolvimento

## Objetivo e origem

Construir uma presença profissional que apresente tanto a formação em Informática e a atuação Full Stack com ênfase em Back-end quanto a produção de jogos, literatura, RPG e materiais educativos. A identidade lo-fi, as cores roxo e dourado e o conjunto de obras foram definidos como elementos do portfólio.

## Desenvolvimento assistido por IA

A implementação contou com ChatGPT para assistência à programação, análise de soluções, depuração, produção de documentação e apoio a recursos visuais. O autor definiu requisitos, conteúdo, organização dos projetos, escolhas de interface e critérios de aprovação; testou versões no navegador e solicitou correções observadas no uso real.

```mermaid
flowchart TD
    A[Requisito e objetivo] --> B[Planejamento]
    B --> C[Implementação assistida por IA]
    C --> D[Revisão do código e conteúdo]
    D --> E[Publicação e teste funcional]
    E --> F{Atende ao requisito?}
    F -->|Não| B
    F -->|Sim| G[Versão aprovada e documentação]
```

## Decisões e exemplos

### Estudos de caso em vez de uma lista de tecnologias
O portfólio apresenta o problema, a participação e os resultados de cada projeto. A contribuição em Gestão Rural é diferenciada da autoria de aplicações independentes; Portal do Mestre e Hexatombe são apresentados como projetos separados.

### Biblioteca autoral
A leitura deixou de depender apenas do download de PDFs. Foram integrados leitores digitais, páginas de apresentação e materiais de apoio. As capas e textos de apresentação seguem os projetos originais.

### Paginação do Ímpeto
A leitura dupla agrupava páginas pela paridade, fazendo algumas aberturas de capítulo aparecerem à direita. A solução passou a construir pares respeitando as aberturas de capítulo, preservando a ordem e sem inserir páginas artificiais. O leitor independente da aventura remove a abertura redundante do capítulo 10.

### Responsividade e leitura por toque
Depois da homologação em desktop, os leitores foram refinados para ocupar a altura útil do celular, com controles maiores, página única e zoom por pinça. O autor confirmou o funcionamento após os ajustes móveis.

### Sincronização da capa
A capa final foi atualizada após aprovação do autor. O manifesto e o catálogo apontam para o mesmo PNG; a primeira página do PDF publicado é atualizada por script durante o build, verificando a contagem de páginas. Essa decisão evita a divergência entre o livro online e o download sem reconstruir todo o miolo.

## Qualidade e transparência

O histórico mantém a distinção entre verificações de estrutura, testes simulados, compilação na Vercel e homologação manual. O build não substitui testes de interface nem comprova equilíbrio das regras do Ímpeto. A edição do RPG permanece identificada como playtest.

[Arquitetura](arquitetura.md) · [Testes](../TESTES.md) · [Changelog](../CHANGELOG.md)
