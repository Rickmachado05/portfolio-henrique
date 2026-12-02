# Validação e testes

## Estado de referência — v1.16.16

| Verificação | Estado / evidência |
| --- | --- |
| Build de produção Next.js | Confirmado nos logs da Vercel para o commit `632bfb2` |
| Capa do PDF | Log do prebuild: capa oficial incorporada; 132 páginas preservadas |
| Deploy | Publicação de produção concluída |
| Leitores desktop e mobile | Funcionamento confirmado pelo autor após os ajustes |
| Capa, apresentação e navegação final | Autor confirmou a versão atual do portfólio |
| Teste JS em DOM simulado | Script disponível; não reexecutado nesta revisão documental |
| Preenchimento de todos os campos em leitores PDF diferentes | Não homologado de forma independente |
| Revisão ortográfica, mecânica e balanceamento do Ímpeto | Em playtest; não concluídos por esta revisão |
| Auditoria completa de segurança/acessibilidade | Não executada |

## Checklist de regressão para futuras versões

- [ ] Abrir página inicial, menu de projetos, filtros, sete estudos de caso e navegação entre eles.
- [ ] Conferir biblioteca autoral, identidade visual, mídias, perfil, currículos e links de contato.
- [ ] Conferir capa oficial do Ímpeto no catálogo, biblioteca, estudo de caso, leitor e download PDF.
- [ ] Conferir 132 páginas do Ímpeto, 30 páginas online do Farol e as 114 páginas do PDF de Laços; revisar guardas e panoramas do último.
- [ ] Navegar com teclado, botões e toque; testar sumário, zoom, limites, marcadores e retomada aplicáveis.
- [ ] Testar celular em retrato e paisagem, com barras do navegador visíveis; confirmar ausência de troca involuntária durante zoom.
- [ ] Baixar PDFs e testar preenchimento da ficha universal em leitor compatível.
- [ ] Executar npm ci, npm run typecheck, node scripts/testar_leitor_impeto.cjs e npm run build.
- [ ] Conferir logs e domínio de produção, revisar eventuais alertas de dependências e mídia.

O checklist é um roteiro para novas regressões, não uma declaração de que todos os testes foram executados agora.

## Histórico de validações anteriores

Os registros abaixo são históricos e preservados para rastreabilidade; não devem ser interpretados como pendências atuais sem nova conferência.

## v1.16.8 — Verificações desta entrega

- [x] Manifestos e sequências de imagens: 132 e 31 páginas.
- [x] PDFs: páginas e sumários verificados; novas páginas renderizadas para inspeção.
- [x] Arquivos de download e leitores presentes.
- [ ] Build Next.js e homologação no navegador do usuário.
- [ ] Revisão ortográfica e mecânica integral.

## v1.16.7 — Revisão da apresentação do Ímpeto

### Verificações executadas

- [x] TypeScript (`npm run typecheck`).
- [x] Teste de lógica do leitor em DOM simulado (`node scripts/testar_leitor_impeto.cjs`).
- [x] Comparação com v1.16.6: todos os arquivos preservados, pasta `public/` idêntica byte a byte por CRC, sem referências externas ao miolo na apresentação, quatro espaços de arte configuráveis.
- [ ] Build de produção e homologação visual: ambiente com SWC apenas para Windows, sem acesso ao registro npm para instalação do binário Linux.

### Homologação no navegador

- [ ] Conferir seis cards em duas linhas no desktop (e grade responsiva), texto para iniciantes/veteranos e campanha de exemplo nas ferramentas para mestres.
- [ ] Confirmar ausência das seções de galeria e lista de capítulos; o sumário do leitor permanece disponível.
- [ ] Conferir o espaço panorâmico e os três espaços de bastidores: sem imagens quebradas, sem uso de páginas do miolo, sem downloads fictícios.
- [ ] Conferir a capa oficial, biblioteca, materiais, relato do autor, créditos e atalhos para leitura.
- [ ] Testar leitor, sumário, zoom, marcadores e retomada; repetir a regressão dos demais projetos e leitores.
- [ ] Executar `npm ci`, `npm run typecheck` e `npm run build`; validar no navegador antes da publicação.

Os roteiros abaixo são históricos: a galeria e o índice externo da v1.16.6 foram removidos nesta versão.

## v1.16.6 — Revisão editorial do Ímpeto

### Validação realizada na preparação

- [x] TypeScript (`tsc --noEmit`) e sintaxe dos scripts do leitor.
- [x] `node scripts/testar_leitor_impeto.cjs`: lógica em DOM simulado, incluindo os nove atalhos, parâmetros inválidos, retomada, marcadores, zoom, sumário, limites e modo móvel.
- [x] Conferência de integridade: nenhum arquivo da v1.16.5 removido; 132 páginas do Ímpeto e todos os arquivos de Laços preservados byte a byte; manifesto e caminhos de mídia conferidos.
- [ ] Build Next.js e teste visual completo no navegador: dependências SWC para Linux indisponíveis na base; navegador bloqueou a navegação ao servidor local pela política do ambiente. O teste simulado não substitui a homologação.

### Homologação da página

- [ ] Conferir apresentação, legenda editorial discreta, 132 páginas e nove capítulos.
- [ ] Abrir a obra pela biblioteca e testar os botões Ler o livro, Materiais de jogo e Abrir leitor.
- [ ] Abrir cada capítulo pelo novo índice; conferir página correspondente e retomada após recarregar.
- [ ] Conferir a galeria com quatro imagens e a seleção por miniaturas.
- [ ] Conferir os quatro espaços de materiais (sem downloads ativos até haver arquivos) e o espaço reservado ao depoimento do autor.
- [ ] Conferir os três cartões de processo, créditos, nota editorial e próximo projeto.
- [ ] Validar layout responsivo, teclado e ausência de transbordamento em telas estreitas.
- [ ] Repetir regressão da v1.16.5: biblioteca, leitores, projetos e links profissionais.
- [ ] Executar `npm ci`, `npm run typecheck`, `npm run build` e homologar no navegador antes de publicar.

## v1.16.5 — Biblioteca digital e documentação profissional

### Validação executada no ambiente de preparação

- [x] Conferência CRC dos 363 arquivos de origem (sem caches e dependências).
- [x] TypeScript: `tsc --noEmit` e sintaxe JavaScript dos dois leitores.
- [x] Decodificação de todas as 92 imagens do Ímpeto e 113 imagens de miolo de Laços (a capa é uma textura separada; PDF de 114 páginas).
- [ ] Build Next.js: bloqueado pela ausência do binário SWC para Linux e falta de acesso ao registro npm. Repetir com `npm ci` no ambiente de teste.
- [ ] Testes funcionais em navegador: navegação para o servidor de teste bloqueada pela política do ambiente. Não homologados nesta entrega.

### Homologação manual no Next.js

- [ ] Executar `npm ci`, `npm run typecheck`, `npm run build` e `npm run dev` (pare o build/start antes de usar a porta 3000).
- [ ] Na biblioteca `/#obras`, selecionar cada obra com mouse, setas e toque; conferir capa, status e atalhos.
- [ ] Abrir Ímpeto pela biblioteca, lista de projetos, capa e botões da página própria; confirmar aviso de playtest e 132 páginas.
- [ ] Testar página inicial, última página, sumário, navegação numérica, zoom, marcador, retorno após recarregar e modo único/duplo; conferir celular e desktop.
- [ ] Conferir botão Obra do Ímpeto e de Laços; ambas as abas devem exibir o favicon do portfólio.
- [ ] Abrir Laços de Esperança, girar o livro, folhear, testar zoom, modo texto, PDF e galeria de 31 pranchas (incluindo spoilers).
- [ ] Abrir materiais técnicos dos três projetos de software; conferir distinção entre repositório, arquitetura, estudo de caso e documentação.
- [ ] Verificar GitHub, LinkedIn, currículos, formulário/contatos, vídeos, download ArcanaSurvivor e a palestra/animação; confirmar navegação e responsividade.
- [ ] Antes de publicar, revisar a autorização para expor a edição provisória e confirmar os endereços definitivos; não há links externos novos inventados.

## v1.16.4 — Acabamento dos bastidores

- [ ] Conferir as três etapas e os créditos em desktop e celular.
- [ ] Conferir os atalhos finais de leitura e PDF.
- [ ] Confirmar que o depoimento e as demais seções permanecem intactos.

## v1.16.3 — Depoimento do autor

- [ ] Conferir o texto, a assinatura e a mensagem final no desktop e no celular.
- [ ] Conferir a leitura e a navegação da galeria sem alterações.

## v1.16.2 — Cenários e bastidores

- [ ] Conferir Restaurante da Sophie e Região de Lenda Verde no filtro Cenários sem spoilers.
- [ ] Habilitar spoilers e conferir Refúgio de Liena e Ilha de Liena, total de 31 pranchas.
- [ ] Abrir as quatro pranchas, ampliar e navegar.
- [ ] Revisar o relato do autor e seu layout em desktop e celular.

## v1.16.1 — Capa e objetos

- [ ] Conferir a capa na biblioteca autoral, lista de projetos e página da obra.
- [ ] Conferir filtro Objetos, miniaturas, ampliação e navegação.
- [ ] Habilitar spoilers para visualizar as cinco pranchas de objetos.
- [ ] Conferir que o leitor continua com a capa correta e todas as páginas.

## v1.16.0 — Homologação de Laços de Esperança

- [ ] Abrir a obra pela biblioteca da home e catálogo.
- [ ] Abrir o leitor e retornar à obra.
- [ ] Girar, ampliar, folhear e fechar pelas guardas; retomar progresso.
- [ ] Confirmar última abertura com as duas ilustrações.
- [ ] Baixar PDF.
- [ ] Filtrar pranchas, autorizar spoilers, ampliar e fechar com Esc.
- [ ] Conferir layout em desktop e celular e os demais projetos.

## v1.14.6 — Transição contínua da pena

- Transpilação sintática dos 26 arquivos TS/TSX sem erros.
- Testes isolados do componente real com hooks, DOM e relógio simulados a 60 fps: repouso, entrada e saída do cursor, retomada após 1,2 s sem movimento, pausa sem salto, retomada, teclado, toque, limites, aria-valuenow, preferência de movimento reduzido e cancelamento do requestAnimationFrame. Verificadas posições dentro de 0–100 e continuidade entre frames.
- Removida a animação CSS concorrente. Sem mudanças de layout ou mídias.
- Pendente: build/typecheck Next.js, hidratação e homologação no navegador real.

## v1.14.5 — Acabamento da pena e imagens

- Transpilação sintática dos 26 arquivos TypeScript/TSX sem erros.
- Reprodução estática no Chromium em seis resoluções (1920×1080, 1366×768, 1024×650, 768×1024, 390×844 e 320×640): cursor default na área da pena, quatro imagens carregadas com object-fit cover e sem overflow horizontal.
- Testes isolados dos eventos da pena com hooks simulados: movimento do cursor, toque, teclado, limites, pausa e retomada preservados.
- Pendente: build Next.js, hidratação e interação real no navegador. Prévias com fontes alternativas.

## v1.14.4 — Respiração e imagens de Celeste

- Transpilação de sintaxe dos 26 arquivos TS/TSX sem erros; não equivale a typecheck ou build.
- Reprodução estática dos componentes reais e CSS em Chromium em 1920×1080, 1366×768, 1024×650, 768×1024, 390×844 e 320×640 sem rolagem horizontal. Quatro imagens locais carregadas e exibidas com object-fit: contain, sem recorte. Fundo da reflexão removido. Links e âncoras preservados.
- Teste isolado das funções e eventos reais da pena, com estado React simulado: cursor, toque, setas, PageUp/PageDown, Home/End, Escape, limites, pausa e retomada.
- Prévias estáticas com fontes alternativas; build Next.js, typecheck, hidratação e interação real no navegador do usuário pendentes.

## v1.14.3 — A jornada pela montanha

- Transpilação sintática de 25 arquivos TS/TSX sem erros (não equivale a typecheck ou build).
- Reprodução estática dos componentes reais com CSS em Chromium: 1920×1080, 1366×768, 1024×650, 768×1024, 390×844 e 320×640 sem overflow horizontal.
- Quatro fragmentos, seis temas, reflexão, imagens locais, âncoras e links YouTube/Genially conferidos; seção de materiais redundante ausente.
- Cenas externas identificadas, mas não baixadas por falha de rede; usadas ilustrações SVG locais com links de referência. Links externos não foram testados ao vivo.
- Prévias offline com fontes alternativas. Build Next.js, hidratação e reprodução online pendentes.

## v1.14.1 — Mind About Me: créditos e registros

- Transpilação de sintaxe dos 24 arquivos TypeScript/TSX sem erros.
- Reprodução estática dos componentes e CSS reais em Chromium: 1920×1080, 1366×768, 1024×650, 768×1024, 390×844 e 320×640, sem rolagem horizontal; imagens carregadas, três etapas, quatro contribuições, duas opções de materiais e âncoras presentes.
- Contraste dos créditos corrigido na cópia WebP; original preservado byte a byte. Imagens fornecidas de Celeste e da palestra preservam enquadramento e proporção.
- Prévia offline com fontes alternativas; não valida hidratação React, build Next.js ou serviços externos.

## v1.14.0 — Mind About Me

- Transpilação de sintaxe de 24 arquivos TS/TSX sem erros (não equivale a typecheck ou build Next.js).
- Reprodução estática dos componentes e CSS reais no Chromium em 1920×1080, 1366×768, 1024×650, 768×1024, 390×844 e 320×640: sem overflow horizontal; imagens carregadas, âncoras, quatro contribuições, três etapas da jornada e dois materiais presentes.
- Estados de prévia e iframe renderizados separadamente; URL do player e links externos conferidos no código. Não foi testada a hidratação React nem a reprodução online do vídeo.
- Prévia offline usa fontes de fallback. Build Next.js e serviços externos aguardam homologação.
- Páginas dos livros e demais componentes preservados.

# Checklist de validação — v1.0

- [ ] `npm install` termina sem erros.
- [ ] `npm run build` compila sem erros.
- [ ] A home carrega e a ilustração lo-fi preserva o enquadramento.
- [ ] Menu funciona em desktop e celular.
- [ ] Cada um dos seis projetos abre seu estudo de caso.
- [ ] Filtro de categorias da listagem responde.
- [ ] Galerias abrem imagens e vídeos corretos.
- [ ] Vídeos curtos reproduzem com controles e sem autoplay.
- [ ] Links GitHub, YouTube e Genially estão corretos.
- [ ] PDF de exemplo abre.
- [ ] E-mail `mailto:` abre o aplicativo correspondente.
- [ ] Textos não exageram funcionalidades ainda em teste.
- [ ] Layout funciona em 390px, 768px e 1440px.
- [ ] Contraste e navegação por teclado estão aceitáveis.
- [ ] Publicação Vercel concluída somente após aprovação visual.

## v1.4.0 — Botões menu de anime

- CSS validado com PostCSS.
- Em reprodução isolada do CSS e markup no Chromium: botões do banner dentro da janela em 1440×900, 1024×650 e 390×844, recorte angular aplicado e foco visível.
- Pendente: homologação visual no projeto Next.js real e build completo.

## Homologação v1.5.0

- [ ] Em 100% de zoom, verificar a largura e legibilidade da seção Projetos em destaque.
- [ ] Portal do Mestre selecionado inicialmente com a capa conceitual.
- [ ] Alternar os quatro projetos por clique e teclado; confirmar imagem, descrição, tecnologias, link e cor.
- [ ] Abrir a página do Portal e confirmar que as capturas e vídeos reais continuam disponíveis.
- [ ] Testar no celular, sem rolagem horizontal.
- [ ] Confirmar que a primeira dobra aprovada não mudou.

## v1.5.1 — Galeria imersiva

- Sintaxe TSX verificada por transpileModule.
- Reprodução do markup e CSS no Chromium (fontes de fallback, sem runtime Next.js): 1920×1080, 1366×768, 1024×650 e 390×844.
- Quatro estados renderizados com imagens reais, sem rolagem horizontal e com CTA dentro do painel.
- Pendente: build Next.js e homologação no navegador do usuário, com Google Fonts.

## v1.5.2 — Homologação

- [ ] Confirmar a faixa de miniapresentação abaixo da abertura, sem bordas rígidas.
- [ ] Clicar em Conhecer meus projetos em 100% de zoom: a próxima seção não deve aparecer na mesma dobra em desktop, ao alinhar o início dos projetos.
- [ ] Confirmar que o scroll permanece livre e a galeria funciona como antes.
- [ ] Testar celular e janelas baixas: o conteúdo deve crescer sem corte.

## v1.5.3
- Verificação estática: a faixa ocorre uma vez, dentro da seção #projetos, antes do título.
- Homologar em 100% de zoom: clique em Conhecer meus projetos; confirme a faixa e a galeria juntas, sem a próxima seção prematuramente visível.
- Verificar em celular e janela de baixa altura; a rolagem deve continuar livre.
- Build e teste no navegador ainda pendentes.

## v1.5.4 — Homologação das capas

- [ ] Alternar os quatro projetos em 100% de zoom; conferir arte, foco e legibilidade.
- [ ] Confirmar as novas capas na listagem e nas páginas individuais.
- [ ] Conferir capturas e vídeos reais nos estudos de caso.
- [ ] Confirmar que o layout aprovado da v1.5.3 permanece igual.
- [ ] Executar `npm run build` no ambiente com dependências instaladas.

## v1.5.5

- Verificação estática: capa WebP válida e referência compartilhada pelas três apresentações do projeto.
- [ ] Conferir a nova capa no navegador e a reprodução da gameplay.
- [ ] Executar build no ambiente com dependências instaladas.

## v1.6.0 — Biblioteca autoral
- [ ] Conferir a biblioteca em 100% de zoom, especialmente a leitura da capa central e as capas laterais.
- [ ] Clicar nas capas, setas e indicadores; testar setas do teclado com foco na biblioteca.
- [ ] Deslizar horizontalmente no celular e confirmar que a rolagem vertical continua livre.
- [ ] Abrir as três páginas das obras; verificar o filtro Literatura no arquivo de projetos.
- [ ] Confirmar que a abertura e a galeria de software continuam intactas.
- [ ] Executar `npm run build` no ambiente com dependências instaladas.

Verificações desta entrega: sintaxe TS/TSX via transpileModule (não substitui typecheck completo); handlers de clique, setas, teclado, navegação circular e toque exercitados isoladamente; reprodução estática do markup/CSS no Chromium com os três estados em 1920×1080, 1366×768, 1024×650, 390×844 e 320×640, sem rolagem horizontal. Fontes de fallback na prévia. Build Next.js e teste integrado no navegador pendentes.

## v1.6.1 — Homologação

- Sintaxe de todos os TS/TSX verificada por transpileModule; recursos de projetos e mídias encontrados.
- Controles testados isoladamente: setas, seleção por capa, circularidade, teclado e gesto horizontal.
- Reprodução isolada do markup/CSS em Chromium (fontes de fallback): três seleções em 1920×1080, 1366×768, 1024×650, 390×844 e 320×640, sem rolagem horizontal. Botão visível em 1366×768 e 1024×650 ao alinhar a seção; em celular muito baixo, rolagem normal.
- Pendente: build Next.js completo e homologação visual no navegador do usuário.


## v1.6.2 — Navegação

- Verificação estática: todos os links de âncora do menu principal possuem destinos únicos na home; Minha trajetória aponta para a seção 04; Um pouco sobre mim permanece na seção 03.
- [ ] No site em execução, clicar em Minha trajetória no menu desktop e mobile e confirmar a seção 04.
- [ ] Confirmar também a navegação a partir de uma página de projeto.
- [ ] Build Next.js completo (pendente).


## v1.6.3 — Foco em Sobre mim

- Reprodução isolada do HTML das seções 03 e 04 e CSS real no Chromium, com fontes de fallback.
- Testadas as resoluções 1920×1080, 1764×864, 1366×768, 1024×650, 768×1024, 390×844 e 320×640: seção 04 fora da primeira dobra após navegar para #sobre, texto sem recorte e sem rolagem horizontal.
- [ ] Homologar no site Next.js real a 100% de zoom e confirmar navegação e rolagem livre.
- [ ] Build Next.js completo.


## v1.7.0 — Perfil pessoal

- Sintaxe TS/TSX: verificada com transpileModule (não equivale a typecheck completo).
- Reprodução do JSX/CSS em Chromium, com fontes de fallback e imagens locais: 1920×1080, 1600×900, 1366×768, 1280×720, 1024×650, 900×700, 768×1024, 390×844 e 320×640.
- Sem rolagem horizontal; foto carregada, card dentro da largura, seção seguinte fora da primeira dobra no desktop.
- Links oficiais GitHub e LinkedIn, atalho #sobre e currículo desabilitado conferidos no DOM.
- Next.js e React não estão instalados no ambiente de testes; build, typecheck completo e homologação no navegador local ainda pendentes.
- Verificar as fontes reais carregadas, os links, a proporção do card e a rolagem no site com npm run dev.


## v1.7.1 — Perfil compacto e menu

- Sintaxe TS/TSX validada com transpileModule.
- Reprodução estática do JSX e CSS no Chromium (fontes de fallback, sem Next.js): 1907×931, 1920×1080, 1366×768, 1280×720, 1024×650, 900×700, 811×650, 768×1024, 390×844 e 320×640.
- Sem rolagem horizontal; foto e links preservados; seção seguinte fora da primeira dobra no desktop.
- Menu desktop sem colisão com a marca, incluindo 811px; link Sobre mim presente no markup compartilhado com mobile e destino #sobre existente.
- Pendente: build Next.js, interação real do menu mobile e homologação com fontes carregadas no navegador do usuário.

## v1.7.2 — Abertura e navegação simplificadas

- Verificação estática: atalho redundante ausente na abertura e no CSS; menu compartilhado desktop/mobile contém Projetos, Sobre mim e Contato.
- Destinos das âncoras preservados; seção Minha trajetória e card profissional inalterados.
- Pendente: homologação no navegador e build Next.js completo.

## v1.7.3 — Página inicial simplificada

- Validação estática: seção removida, sem referências à âncora antiga; Contato / 04 após Sobre mim.
- Sintaxe TSX e CSS verificada com TypeScript transpileModule e PostCSS.
- [ ] Homologar rolagem de Sobre mim para Contato e menu Contato no navegador.
- [ ] Executar build completo Next.js.

## v1.8.0 — Contato
- Transpilação sintática TS/TSX: aprovada.
- Handler de cópia: sucesso e rejeição testados com API simulada.
- Reprodução estática em Chromium (1920×1080, 1366×768, 1280×720, 768×1024, 390×844 e 320×640): sem rolagem horizontal; links e redução de movimento conferidos.
- Prévias usam fontes locais de fallback, não as fontes web.
- Ativação por IntersectionObserver implementada; integração React/Next.js e clipboard real ainda exigem homologação. Não executado build Next.js (dependências locais não instaladas).

## v1.8.1 — Contato por e-mail
- Sintaxe TS/TSX validada por transpileModule; destinatário e assunto dos três destinos conferidos em testes isolados.
- Reprodução estática do layout no Chromium em 1920×1080, 1366×768, 1280×720, 768×1024, 390×844 e 320×640: sem rolagem horizontal; links dentro da tela e redução de movimento preservada.
- Pendente: homologar abertura do aplicativo padrão e Gmail/Outlook em contas reais; build Next.js completo não executado. Nenhum e-mail foi enviado nos testes.

## v1.8.2 — Contato simplificado

- Sintaxe TS/TSX e CSS verificada.
- Reprodução isolada do layout no Chromium em 1920×1080, 1366×768, 1280×720, 768×1024, 390×844 e 320×640: sem rolagem horizontal; sem os CTAs removidos; endereço e atalhos visíveis.
- URLs de mailto, Gmail e Outlook validadas com destinatário e assunto.
- Pendente: build Next.js completo e homologação no navegador real.

## v1.8.3 — Seletor de e-mail

- Sintaxe TS/TSX e URLs de composição validadas, incluindo assunto e destinatário.
- Reprodução do markup real e CSS em Chromium: 1920×1080, 1366×768, 1280×720, 768×1024, 390×844 e 320×640. Controle nativo details/summary abre com clique, fecha com Enter e reabre com Espaço, sem overflow horizontal.
- Pendente: build Next.js e teste da abertura dos serviços no navegador real, que depende da conta e configuração do visitante.

## v1.9.0 — Biblioteca de projetos

Validação executada nesta entrega (ambiente isolado, sem dependências locais do Next.js):

- [x] Transpilação sintática de todos os arquivos TS/TSX com TypeScript.
- [x] Renderização isolada dos componentes do catálogo, com estado simulado: Todos (7), Software (2), Jogos & RPG (3), Literatura (1), Educação (1).
- [x] Callbacks de seleção dos cinco filtros, aria-pressed, contagens e ocultação dos grupos vazios.
- [x] Sete slugs distintos, links e arquivos das capas existentes.
- [x] Reprodução HTML/CSS em Chromium: 1920×1080, 1366×768, 1024×768, 768×1024, 390×844 e 320×640; 30 combinações de tamanho/filtro sem rolagem horizontal, todas as capas carregadas.
- [x] Estilos angulares e declaração da família Fraunces verificados na reprodução. Prévia usa fontes de fallback locais (Google Fonts não carregadas neste teste offline).
- [x] Rótulo Aplicativo de e-mail padrão atualizado.
- [ ] Executar npm install, npm run typecheck e npm run build no ambiente do usuário (dependências Next.js/React indisponíveis neste ambiente).
- [ ] Homologar navegação e filtros reais no navegador e conferir tipografia com fontes carregadas.
- [ ] Revisar visualmente os estudos de caso e a home no site completo.


## v1.10.0 — Validação local

- Sintaxe TS/TSX: 19 arquivos transpilados com TypeScript, sem diagnósticos sintáticos. Não equivale à checagem de tipos ou build Next.js.
- Cinco mídias e respectivos posters verificados no diretório público; dois links de download apontam para MP4 existentes.
- Reprodução estática dos componentes reais com CSS e mídias locais no Chromium, com mocks de Next Image/Link e estado React; seis dimensões (1920×1080, 1366×768, 1024×650, 768×1024, 390×844, 320×640), sem overflow horizontal da página. Cinco estados da galeria renderizados isoladamente. Fontes externas omitidas nas prévias; sem cabeçalho/rodapé nas prévias isoladas.
- `npm install` bloqueado por erro DNS EAI_AGAIN em registry.npmjs.org; build, typecheck e interação no aplicativo real não executados.
- [ ] Homologar abertura, navegação entre as cinco mídias, reprodução dos vídeos e downloads no Next.js real.
- [ ] Conferir o bloco de reconhecimento e voluntariado na home, inclusive em telas menores.
- [ ] Confirmar URL pública e instalador se houver versão distribuível do Portal.


## v1.10.1 — Links do Portal

- Repositório público e domínio de produção verificados pelas integrações GitHub e Vercel.
- Validação estática e sintática dos arquivos; cinco mídias preservadas.
- Pendente: build Next.js e abertura dos links no navegador do usuário.

## v1.11.0 — Gestão Rural
- Transpilação TypeScript/TSX sem diagnósticos de sintaxe: 20 arquivos (não equivale a typecheck completo).
- Reprodução HTML dos componentes com adaptadores de React e Next, sem fontes remotas: 1920×1080, 1366×768, 1024×650, 768×1024, 390×844 e 320×640, sem overflow horizontal.
- Três estados estáticos da galeria renderizados; capa e capturas existentes.
- Conferidos quatro passos do importador, âncoras, destino do repositório configurado e rota seguinte. Nenhum vídeo duplicado em materiais.
- Pendente: build Next.js, hidratação, interação real da galeria, carregamento das fontes externas e teste de acesso ao repositório no navegador. Não há dependências locais instaladas neste ambiente.

## v1.12.0 — Hexatombe: Avatar

- Transpilação de sintaxe TS/TSX: 21 arquivos, sem diagnósticos de erro. Não equivale a typecheck ou build Next.js.
- Reprodução isolada do componente e CSS no Chromium em 1920×1080, 1366×768, 1024×650, 768×1024, 390×844 e 320×640: sem rolagem horizontal. Ambos os estados da galeria renderizados; quatro destinos, atributo download e âncoras conferidos. Fontes alternativas na prévia offline.
- JSON original idêntico byte a byte ao anexo; PDF preexistente preservado. Repositório público e domínio de produção conferidos nas integrações.
- Pendente: build Next.js (dependências indisponíveis no ambiente), teste real da galeria, links, download e importação na versão publicada.

## v1.13.0 — ArcanaSurvivor

- Transpilação dos 22 arquivos TS/TSX sem erro sintático; não equivale a typecheck/build completo.
- Reprodução HTML com adaptadores React/Next e CSS real no Chromium em seis resoluções (1920×1080, 1366×768, 1024×650, 768×1024, 390×844 e 320×640), sem overflow horizontal. Fontes remotas não carregadas na prévia.
- Verificados âncoras, rota seguinte, vídeo e destino/atributo do download. O teste HTTP local foi bloqueado pelo Chromium (ERR_BLOCKED_BY_ADMINISTRATOR).
- ZIP íntegro e SHA-256 do executável extraído idêntico ao original: 8adc9c189eb6baee2265cc35072b95d94ee41837830b47fc87638c9de740cc77. Arquivo PE Windows x64 com rodapé PCK Godot. Não executado nem submetido a verificação de segurança.
- Pendente: build Next.js, download real no site, execução no Windows, verificação de licenças de redistribuição e limites do serviço de hospedagem.


## v1.14.2 — Seção da palestra

- Transpilação sintática dos 24 arquivos TS/TSX sem erros; não equivale a typecheck completo.
- Reprodução HTML isolada com adaptadores de React/Next e CSS real em Chromium: 1920×1080, 1366×768, 1024×650, 768×1024, 390×844 e 320×640, sem rolagem horizontal. Fontes de fallback na prévia offline.
- Conferidos quatro símbolos, seis temas, âncoras, imagens existentes, link Genially e estados estáticos do player. SVG decorativo com prefers-reduced-motion.
- Pendente: build Next.js, hidratação e testes dos links e vídeo no navegador real.

## v1.15.0 — Currículos

- Transpilação sintática de 26 arquivos TS/TSX sem erros. Não equivale a typecheck/build completo.
- PDFs idênticos aos aprovados (SHA-256), destinos locais e atributos download conferidos.
- Prévia HTML isolada do perfil com CSS real em Chromium: 1366, 390 e 320 px, sem overflow horizontal. Fontes de fallback; não é execução do Next.js.
- Pendente: npm install, build Next.js, downloads no navegador real e publicação. Os PDFs contêm telefone/e-mail; confirmar exposição pública antes do deploy.
