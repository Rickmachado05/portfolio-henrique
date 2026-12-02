# Leitores digitais

## Comparação

| Característica | Ímpeto RPG | O Farol Silencioso | Laços de Esperança |
| --- | --- | --- | --- |
| Conteúdo | 132 páginas, 11 capítulos | 30 páginas online; PDF de 31 | PDF de 114 páginas, guardas adicionais no leitor |
| Implementação | HTML/CSS/JS | HTML/CSS/JS | HTML/CSS/JS, exposição e folheamento CSS 3D |
| Navegação | Sumário, número, teclado, deslize, marcadores | Mesmas ferramentas do Ímpeto | Sumário, progresso, teclado, toque e folheamento |
| Zoom | Até 250% no desktop, 400% no celular | Mesmo comportamento | Zoom do leitor até 400% no celular, ampliação de artes e modelo |
| Persistência | Progresso, modo e marcadores | Progresso, modo e marcadores | Progresso e preferência de som |
| Acessibilidade textual | Imagens com identificação, sem transcrição integral | Imagens com identificação, sem transcrição integral | Modo texto a partir do manifesto |

## Ímpeto e Farol

Cada leitor contém `index.html`, `reader.css`, `reader.js`, `livro.json`, `livro.js` e imagens `pages/NNN.webp`. O manifesto JS é carregado localmente pela página e deve permanecer sincronizado ao JSON. O leitor do Ímpeto carrega a capa via campo `cover`, e as demais páginas a partir de seus números.

A sequência de spreads começa pela capa individual. A próxima página de um par só é incluída quando não é abertura de capítulo numerado, permitindo o início de capítulos à esquerda. Em telas pequenas, o modo único prevalece. O parâmetro `?pagina=N` é validado dentro dos limites e removido da URL após sua aplicação.

A chave local `livro:<id>:v1` guarda o progresso, modo e marcadores. A aventura registra `removedPage` e `pageRevision` para migrar posições antigas após retirar a abertura duplicada. A versão independente em PDF mantém 31 páginas; nenhuma alegação de equivalência de paginação é feita.

O zoom modifica a escala da página sem reconstruir a imagem a cada gesto. O deslize horizontal em escala normal navega; o movimento com zoom desloca a página. A pinça não deve provocar troca de página. Os recursos são versionados na URL para reduzir problemas de cache.

## Laços de Esperança

Em `public/lacos-de-esperanca/leitor/`, `manifest.js` fornece as páginas e textos. A exposição representa capa, lombada e contracapa com transformações CSS; o leitor utiliza camadas e animações de virada. Há modos de página única e dupla, guardas iniciais e finais, exibição panorâmica e painel de texto. O armazenamento `lacos-v1-*` conserva preferências e posição, com fallback em memória.

## Manutenção editorial

- Para atualizar a capa do Ímpeto, substituir a imagem oficial e executar `node scripts/atualizar_capa_impeto.cjs` após `npm ci`. O prebuild repete a operação de modo idempotente através da revisão SHA-256.
- Para alterar sumários, revisar manifesto JSON e JS, intervalo de páginas e marcadores. O comando `python scripts/atualizar_livro.py --manifest-only` sincroniza o Ímpeto.
- O modo de conversão integral do script Python exige PyMuPDF e Pillow. Ele regenera WebP e a cópia legada da capa, mas não substitui automaticamente a capa oficial PNG nem o PDF fonte: revisar esses arquivos separadamente antes de publicar uma edição nova.
- A ficha universal (seis páginas; 174 campos digitais) pode ser regenerada por `node scripts/gerar_ficha_impeto.cjs`. Ela é um formulário, não um motor de cálculo de regras.
- A publicação gratuita não equivale a uma licença geral de redistribuição.

[Arquitetura](arquitetura.md) · [Validação](../TESTES.md)
