export type ProjectCategory = "Software" | "Jogos & RPG" | "Educação" | "Literatura";
export type ProjectMedia =
  | { type: "image"; src: string; alt: string; caption: string }
  | { type: "video"; src: string; poster: string; caption: string };

export type ProjectCollection = "technology" | "authorial";

export type Project = {
  collection: ProjectCollection;
  slug: string;
  title: string;
  shortName: string;
  category: ProjectCategory;
  status: string;
  kicker: string;
  summary: string;
  description: string;
  image: string;
  imageFocus?: string;
  conceptArtAlt?: string;
  stack: string[];
  role: string;
  objectives: string[];
  features: string[];
  note?: string;
  media: ProjectMedia[];
  links: { label: string; href: string; detail?: string }[];
  reader?: string;
};

/**
 * Conteúdo separado do layout para que a manutenção do portfólio seja simples.
 * Descrições distinguem funcionalidades demonstradas, relato pessoal e recursos em desenvolvimento.
 */
export const projects: Project[] = [
  {
    slug: "portal-do-mestre",
    collection: "technology",
    title: "Portal do Mestre",
    shortName: "Portal do Mestre",
    category: "Software",
    status: "Em desenvolvimento • versão demonstrável",
    kicker: "01 / PLATAFORMA WEB INTERATIVA",
    summary: "Um espaço para preparar campanhas, conduzir mesas e aproximar jogadores das suas histórias.",
    description: "Projeto autoral de mesa virtual de RPG que reúne gestão de campanhas, personagens, mapas 2D e 3D, ferramentas de narração, dados e recursos multiplayer. A ideia surgiu a partir do criador de fichas de Hexatombe: Avatar e evoluiu para uma plataforma independente, sem integração entre os dois projetos.",
    image: "/images/portal-capa.webp",
    conceptArtAlt: "Ilustração conceitual de uma mesa de RPG e um portal mágico dourado",
    imageFocus: "center",
    stack: ["React", "TypeScript", "Vite", "Three.js", "Node.js", "Multiplayer", "UX"],
    role: "Idealização, definição de requisitos e regras de negócio, decisões de interface, desenvolvimento assistido por IA, revisão da lógica e de aspectos de segurança do código e testes reais nas visões do mestre e do jogador.",
    objectives: [
      "Reunir as ferramentas de preparação e condução de sessões em um só lugar.",
      "Construir uma interface funcional para mestres e convidados, sem exigir cadastro dos jogadores.",
      "Investigar modos de visualização 2D, 3D e experiências mais imersivas."
    ],
    features: [
      "Mesas 2D e 3D com mapas, personagens e ferramentas de cenário.",
      "Fichas, recursos, rolagens de dados e inventário integrados à mesa.",
      "Teste de multiplayer com hospedagem local e conexão de convidados por link.",
      "Visibilidade individual do jogador e organização de sessões."
    ],
    note: "O projeto está em evolução. Os vídeos mostram testes reais de funcionalidades; não representam uma auditoria de estabilidade ou de carga com vários jogadores.",
    media: [
      { type: "image", src: "/images/portal-home.webp", alt: "Painel inicial do Portal do Mestre, com ferramentas e campanhas", caption: "Painel central de campanhas e preparação." },
      { type: "image", src: "/images/portal-2d.webp", alt: "Mesa 2D do Portal do Mestre, com mapa, tokens e controles de mestre", caption: "Mesa 2D e ferramentas de cena." },
      { type: "image", src: "/images/portal-3d.webp", alt: "Mesa 3D do Portal do Mestre com mapa e miniaturas", caption: "Visualização tridimensional do mapa." },
      { type: "video", src: "/videos/portal-ficha.mp4", poster: "/images/portal-ficha.webp", caption: "Ficha, habilidades e dados funcionando dentro da mesa." },
      { type: "video", src: "/videos/portal-multiplayer.mp4", poster: "/images/portal-2d.webp", caption: "Teste gravado com duas perspectivas: mestre e jogador conectado." }
    ],
    links: [
      { label: "Acessar plataforma", href: "https://portal-do-mestre.vercel.app" },
      { label: "Código-fonte no GitHub", href: "https://github.com/Rickmachado05/portal-do-mestre" },
      { label: "Arquitetura do software", href: "https://github.com/Rickmachado05/portal-do-mestre/blob/main/docs/arquitetura.md", detail: "GitHub · Documentação técnica" },
      { label: "Processo de desenvolvimento", href: "https://github.com/Rickmachado05/portal-do-mestre/blob/main/docs/processo-de-desenvolvimento.md", detail: "GitHub · Desenvolvimento assistido por IA" }
    ]
  },
  {
    slug: "gestao-rural",
    collection: "technology",
    title: "Gestão Rural",
    shortName: "Gestão Rural",
    category: "Software",
    status: "Projeto colaborativo",
    kicker: "02 / DESENVOLVIMENTO EM EQUIPE",
    summary: "Uma solução de gestão para atividades rurais, construída em equipe e evoluída a partir de necessidades reais.",
    description: "Sistema web desenvolvido em projeto integrador, com módulos de gestão de clientes e dados operacionais. Entrei após o início dos trabalhos para assumir a liderança do grupo e contribuir para a reorganização da aplicação.",
    image: "/images/gestao-capa.webp",
    conceptArtAlt: "Ilustração conceitual de uma fazenda ao pôr do sol com computador, hortaliças e documentos de gestão",
    imageFocus: "center",
    stack: ["Next.js", "React", "JavaScript", "MySQL", "PDF.js", "PDF → JSON"],
    role: "Liderança assumida durante o projeto; participação em diferentes páginas, reconstrução do banco de dados e desenvolvimento individual do importador de PDF padronizado.",
    objectives: [
      "Ajudar a equipe a reorganizar o sistema existente e seus dados.",
      "Melhorar o fluxo de trabalho com documentos fornecidos no padrão do cliente.",
      "Permitir que dados extraídos sejam revisados antes de serem salvos."
    ],
    features: [
      "Páginas de gestão, busca e cadastro de clientes.",
      "Importação de documentos PDF em formato específico, com transformação para JSON.",
      "Conferência dos dados pelo usuário antes de persistir no banco.",
      "Trabalho colaborativo com histórico público no GitHub."
    ],
    note: "As imagens foram capturadas em ambiente local sem conexão com o banco original. A navegação está disponível, mas operações de persistência não estão demonstradas nas capturas.",
    media: [
      { type: "image", src: "/images/gestao-home.webp", alt: "Página inicial Fazenda São Pedro do projeto Gestão Rural", caption: "Landing page com catálogo de produtos." },
      { type: "image", src: "/images/gestao-planilhas.webp", alt: "Tela de planilhas para seleção de arquivo e conferência JSON", caption: "Fluxo visual da ferramenta de importação e revisão de JSON." },
      { type: "image", src: "/images/gestao-clientes.webp", alt: "Tela de pesquisa e cadastro de clientes do projeto Gestão Rural", caption: "Interface de gerenciamento de clientes." }
    ],
    links: [{ label: "Repositório coletivo no GitHub", href: "https://github.com/SamuelPorcel/gestao-rural" },
      { label: "Estudo de caso técnico", href: "https://github.com/Rickmachado05/Rickmachado05/blob/main/docs/gestao-rural.md", detail: "GitHub · Documentação da contribuição individual" },
      { label: "Histórico de contribuidores", href: "https://github.com/SamuelPorcel/gestao-rural/graphs/contributors", detail: "GitHub · Histórico da equipe" }]
  },
  {
    slug: "hexatombe-avatar",
    collection: "technology",
    title: "Gerador de Fichas — Hexatombe: Avatar",
    shortName: "Hexatombe: Avatar",
    category: "Jogos & RPG",
    status: "Ferramenta de RPG",
    kicker: "03 / INTERFACE & MODELAGEM DE DADOS",
    summary: "Personagens, habilidades e regras transformados em uma experiência de criação de fichas.",
    description: "Aplicação para criar e organizar personagens de uma campanha específica, com elementos, atributos, habilidades e exportação de fichas em formatos utilizáveis fora do site. Foi a inspiração inicial do Portal do Mestre, mas permanece um projeto independente.",
    image: "/images/hexatombe-capa.webp",
    conceptArtAlt: "Ilustração conceitual de dobradores elementais em um cenário inspirado em Avatar",
    imageFocus: "center",
    stack: ["React", "TypeScript", "Vite", "JSON", "jsPDF", "UI"],
    role: "Idealização da ferramenta e das regras, estruturação de dados, definição da experiência e testes com fichas reais da campanha.",
    objectives: [
      "Facilitar a criação de personagens sem perder a identidade da campanha.",
      "Organizar informações de regras e atributos em uma interface legível.",
      "Permitir guardar, compartilhar e exportar dados da ficha."
    ],
    features: [
      "Seleção de elementos, arquétipos e propriedades do personagem.",
      "Prévia detalhada com atributos e habilidades.",
      "Fluxos de importação e exportação em JSON.",
      "Exportação temática em PDF com ficha e técnicas."
    ],
    note: "Capturas reais do criador. O PDF e o JSON são exemplos de ficha de Morgana, personagem fictícia da campanha. O JSON preserva os dados originais da ficha.",
    media: [
      { type: "image", src: "/images/hexatombe-home.webp", alt: "Tela de escolha de elemento no gerador Hexatombe: Avatar", caption: "Seleção de elemento e introdução do fluxo de criação." },
      { type: "image", src: "/images/hexatombe-ficha.webp", alt: "Prévia vertical da personagem Morgana no gerador de fichas", caption: "Prévia da personagem Morgana, com habilidades e atributos." }
    ],
    links: [
      { label: "Acessar criador de fichas", href: "https://hexatombe-avatar.vercel.app" },
      { label: "Código-fonte no GitHub", href: "https://github.com/Rickmachado05/hexatombe-avatar" },
      { label: "Arquitetura do editor", href: "https://github.com/Rickmachado05/hexatombe-avatar/blob/main/docs/arquitetura.md", detail: "GitHub · Documentação técnica" },
      { label: "Motor de regras", href: "https://github.com/Rickmachado05/hexatombe-avatar/blob/main/docs/motor-de-regras.md", detail: "GitHub · Regras e modelagem" },
      { label: "Ver ficha da Morgana (PDF)", href: "/docs/exemplo-ficha-morgana.pdf" },
      { label: "Baixar ficha da Morgana (JSON)", href: "/docs/hexatombe_ficha_morgana.json" }
    ]
  },
  {
    slug: "arcana-survivor",
    collection: "technology",
    title: "ArcanaSurvivor",
    shortName: "ArcanaSurvivor",
    category: "Jogos & RPG",
    status: "Demo 0.1 • desenvolvimento pausado",
    kicker: "04 / DESENVOLVIMENTO DE JOGOS",
    summary: "Um protótipo de jogo independente para experimentar combate, progressão e arquitetura de gameplay.",
    description: "Projeto em Godot 4 usado como laboratório de aprendizado de desenvolvimento de jogos. A protagonista, May, é uma maga que enfrenta criaturas em um cenário gramado. O protótipo explora movimentação, combate e progressão. O desenvolvimento está pausado, sem previsão de retorno.",
    image: "/images/arcana-capa.webp",
    conceptArtAlt: "Ilustração conceitual de May, a maga ruiva de ArcanaSurvivor, em um campo gramado com slimes verdes e morcegos",
    imageFocus: "center",
    stack: ["Godot 4", "GDScript", "Gameplay", "Prototipação"],
    role: "Desenvolvimento e testes das mecânicas, organização de cenas e iteração do protótipo.",
    objectives: [
      "Aprender desenvolvimento de jogos por meio de um projeto próprio.",
      "Experimentar movimentação, combate e ciclos de progressão.",
      "Construir cenas e sistemas reutilizáveis na Godot."
    ],
    features: [
      "Movimentação da personagem em ambiente de jogo.",
      "Inimigos, efeitos e indicadores de recursos.",
      "Interface para escolha de melhorias durante a partida.",
      "Gameplay real capturada durante o desenvolvimento."
    ],
    note: "Gameplay registrada durante o desenvolvimento. A demo 0.1 é um registro experimental; não há previsão de novas versões. A capa é uma interpretação artística, não uma captura do jogo.",
    media: [
      { type: "video", src: "/videos/arcana-gameplay.mp4", poster: "/images/arcana-poster.jpg", caption: "Gameplay curta gravada no protótipo em Godot 4." }
    ],
    links: [{ label: "Baixar demo 0.1", href: "/downloads/ArcanaSurvivor-demo-v0.1-Windows.zip" }]
  },
  {
    slug: "impeto-rpg",
    collection: "authorial",
    title: "Ímpeto RPG 1.0 — Livro de Regras",
    shortName: "Ímpeto RPG",
    category: "Jogos & RPG",
    status: "Edição de playtest",
    kicker: "05 / CRIAÇÃO & DOCUMENTAÇÃO",
    summary: "Um sistema universal de RPG de mesa para iniciantes e veteranos, com regras modulares, livro ilustrado e leitor digital gratuito.",
    description: "Ímpeto é um sistema autoral de RPG de mesa pensado para sustentar diferentes tipos de campanha. Reúne criação de personagens, resolução de testes, combate, construção de habilidades e ferramentas para mestres em um livro ilustrado de acesso gratuito.",
    image: "/images/impeto-capa-oficial.png",
    imageFocus: "center 18%",
    stack: ["Design de sistemas", "RPG", "Escrita técnica", "Playtesting"],
    role: "Criação do sistema, documentação e organização das regras, decisões de balanceamento e preparação da edição de playtest.",
    objectives: [
      "Conceber regras modulares para campanhas diferentes.",
      "Transformar decisões de jogo em documentação clara.",
      "Evoluir o sistema com testes reais e feedback."
    ],
    features: [
      "Conjunto de regras para atributos, combate e habilidades.",
      "Construção e evolução de personagens.",
      "Tutorial de criação de campanhas e campanha de exemplo.",
      "Livro com identidade visual própria.",
      "Leitor digital com sumário, zoom, marcadores, retomada e páginas únicas ou duplas."
    ],
    note: "O conteúdo desta edição está sujeito a ajustes decorrentes dos testes e da revisão editorial. A edição ilustrada contém 132 páginas e inclui O Farol Silencioso, também disponível separadamente.",
    media: [
      { type: "image", src: "/images/impeto-capa-oficial.png", alt: "Capa de Ímpeto RPG com silhuetas de personagens fantásticos em roxo e dourado", caption: "Capa do Ímpeto RPG." }
    ],
    reader: "/livros/impeto/index.html",
    links: [{ label: "Ler o livro", href: "/livros/impeto/index.html" }]
  },
  {
    slug: "lacos-de-esperanca",
    collection: "authorial",
    title: "Laços de Esperança",
    shortName: "Laços de Esperança",
    category: "Literatura",
    status: "Edição ilustrada • Disponível para leitura",
    kicker: "06 / LITERATURA & CRIAÇÃO AUTORAL",
    summary: "Uma história de fantasia sobre distância, tempo, amadurecimento e os laços que permanecem.",
    description: "Uma novela de fantasia e cotidiano que acompanha o encontro de dois jovens em um chalé nas montanhas. Entre cartas, descobertas e magia elemental, a narrativa explora o afeto, a saudade, a liberdade e a esperança de recomeçar.",
    image: "/lacos-de-esperanca/leitor/texturas/capa.webp",
    imageFocus: "center 22%",
    stack: ["Escrita criativa", "Worldbuilding", "Fantasia", "Diagramação"],
    role: "Autoria da narrativa, criação de personagens e do universo, direção da identidade visual e preparação da edição ilustrada.",
    objectives: ["Contar uma história de fantasia centrada nos vínculos humanos.", "Construir um universo de magia elemental e personagens com histórias próprias.", "Preparar uma edição ilustrada com identidade literária."],
    features: ["Manuscrito com prefácio e dez capítulos completos.", "Narrativa que integra cartas e poemas.", "Edição ilustrada com 114 páginas no PDF, leitor 3D e pranchas conceituais."],
    note: "Texto e direção artística e editorial de Henrique Machado Souza. Ilustrações e projeto gráfico desenvolvidos com auxílio de inteligência artificial.",
    media: [{ type: "image", src: "/lacos-de-esperanca/leitor/texturas/capa.webp", alt: "Capa de Laços de Esperança com os protagonistas, cartas, flores e um céu estrelado", caption: "Capa da edição ilustrada." }],
    reader: "/lacos-de-esperanca/leitor/index.html",
    links: [{ label: "Ler o livro em 3D", href: "/lacos-de-esperanca/leitor/index.html" }, { label: "Baixar PDF", href: "/lacos-de-esperanca/leitor/livro.pdf" }]
  },
  {
    slug: "mind-about-me",
    collection: "authorial",
    title: "Mind About Me & Celeste",
    shortName: "Mind About Me",
    category: "Educação",
    status: "Projeto social • SENAC",
    kicker: "07 / EDUCAÇÃO & IMPACTO SOCIAL",
    summary: "Animação, roteiro e palestras que usam narrativas para conversar sobre saúde mental com estudantes.",
    description: "Projeto educativo criado inicialmente de forma colaborativa no SENAC. Participei da direção, roteiro e dublagem da animação Mind About Me e criei seu logotipo original. Depois da formação, continuei desenvolvendo e apresentando a palestra sobre saúde mental com Celeste para novas turmas, em parceria com a instituição.",
    image: "/images/mind-logo.webp",
    imageFocus: "center center",
    stack: ["Direção", "Roteiro", "Dublagem", "Identidade visual", "Educação", "Apresentações"],
    role: "Criação do logotipo original, direção, roteiro e dublagem de Aurora e Alex na animação, com créditos compartilhados com a equipe. Continuidade individual das pesquisas, revisões e apresentações da palestra em parceria com o SENAC.",
    objectives: [
      "Abordar temas de saúde emocional com linguagem acessível aos jovens.",
      "Utilizar uma narrativa de videogame como apoio à reflexão e ao aprendizado.",
      "Atualizar o conteúdo a partir de novas leituras e experiências, sem repetir mecanicamente a palestra."
    ],
    features: [
      "Animação 2D Mind About Me, com produção colaborativa.",
      "Palestra educativa sobre saúde mental a partir do jogo Celeste.",
      "Apresentações para novas turmas do ensino médio em parceria com o SENAC.",
      "Revisão anual e reformulação da narrativa em versões posteriores."
    ],
    note: "Vivências pessoais serviram de inspiração para o desenvolvimento da palestra; detalhes íntimos são preservados neste portfólio.",
    media: [
      { type: "image", src: "/images/mind-logo.webp", alt: "Logotipo original do Mind About Me, com coração, cérebro e flores", caption: "Logotipo original criado por Henrique Machado." },
      { type: "image", src: "/images/mind-poster.jpg", alt: "Cena real da animação Mind About Me", caption: "Quadro da animação educativa Mind About Me." },
      { type: "image", src: "/images/mind-diario.webp", alt: "Cena com diário da animação Mind About Me", caption: "O diário e as experiências pessoais aparecem na linguagem visual do projeto." }
    ],
    links: [
      { label: "Assistir no YouTube", href: "https://www.youtube.com/watch?v=uEorPi4HPjQ" },
      { label: "Abrir palestra no Genially", href: "https://view.genially.com/64f76bbb93d8be001840cef7" }
    ]
  }
];

export const featuredProjects = projects.slice(0, 4);
export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
