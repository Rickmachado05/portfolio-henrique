# Publicação e manutenção

## Ambiente local

```bash
npm ci
npm run dev
```

Node.js 20 ou 22 LTS é a referência de desenvolvimento. Utilize a versão de Node compatível com as dependências. A raiz do projeto contém package.json.

## Verificações antes de publicar

```bash
npm run typecheck
node scripts/testar_leitor_impeto.cjs
npm run build
npm start
```

O teste do leitor utiliza DOM simulado. Não substitui a verificação no navegador real. Consulte [TESTES.md](../TESTES.md).

## Pipeline

1. Atualizar a branch main do GitHub mantendo package.json e package-lock.json coerentes.
2. A integração Git da Vercel inicia a instalação e o build Next.js.
3. O comando prebuild executa `scripts/atualizar_capa_impeto.cjs` para atualizar a primeira página do PDF e verificar as 132 páginas do manifesto.
4. Conferir o status do deploy e os logs de build; depois validar o domínio de produção.

**Produção:** [portfolio-henrique-pi.vercel.app](https://portfolio-henrique-pi.vercel.app/)

O PDF fonte no Git mantém a capa anterior até que uma versão binária atualizada seja enviada ao repositório. O build produz o arquivo de distribuição com a nova capa. Para obter essa versão localmente, execute o build ou o script da capa; a execução altera o arquivo local do PDF. Não commitar alterações binárias geradas inadvertidamente. O GitHub limita arquivos individuais grandes; verificar os tamanhos antes de incluir novos materiais.

## Atualizar conteúdo

| Recurso | Local |
| --- | --- |
| Projetos e metadados | src/data/projects.ts |
| Perfil e currículos | src/data/profile.ts e public/docs/ |
| Ímpeto: texto e materiais | src/data/impeto.ts |
| Ímpeto: capa | public/images/impeto-capa-oficial.png e manifesto |
| Leitores | public/livros/ e public/lacos-de-esperanca/leitor/ |
| Estilos | src/app/globals.css e CSS dos leitores |

Manter paths válidos, imagens com descrição apropriada, créditos e estado editorial. Testar desktop, celular e links diretos. Para compartilhar o site, usar o domínio permanente e não o URL de uma publicação antiga.

## Cuidados

O repositório é público. Não adicionar arquivos de ambiente, credenciais, materiais privados ou dados pessoais não autorizados. A pasta public é distribuída pelo site. Os livros de RPG continuam em playtest; a publicação técnica não certifica as regras.

[README](../README.md) · [Changelog](../CHANGELOG.md)
