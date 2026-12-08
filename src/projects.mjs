const git = "https://github.com/Davidlopes99/";
const pages = "https://davidlopes99.github.io/";
export const github = "https://github.com/Davidlopes99";
export const institutional = "https://gems-uff.github.io/ping/";
export const merged = "https://github.com/gems-uff/ping/pull/6";
export const paper = "https://profs.ic.uff.br/~troy/papers/2012_SBGames_PinG.pdf";

export const projects = [
  {
    id: "pingodot", name: "PinGODOT", repo: git + "PinGODOT-Showcase", demo: pages + "PinGODOT-Showcase/",
    image: "ping", tags: ["Godot 4", "GDScript", "JavaScript"],
    evidence: { url: merged, pt: "Contribuição incorporada pela UFF", en: "Merged UFF contribution" },
    pt: {
      category: "Pesquisa aplicada · UFF", alt: "Cena do exemplo jogável de coleta de moedas no Godot",
      note: "O addon Godot é a contribuição de pesquisa. O explorador Web é uma vitrine assistida por IA.",
      intro: "Uma ferramenta de pesquisa para investigar como ações, objetos e mudanças de estado se relacionam durante uma partida.",
      problem: "Um registro cronológico informa que o jogador coletou uma moeda. A proveniência conecta o evento ao objeto, ao sinal e ao método envolvidos. Isso ajuda a investigar o resultado de uma sessão e a conferir a cobertura da instrumentação.",
      flow: ["Cena Godot", "Coleta configurável", "Grafo tipado", "JSON e inspeção"],
      decision: "O PinGODOT Manager configura a captura de propriedades, sinais e métodos instrumentados. O núcleo representa agentes, atividades e entidades em um grafo, e o exportador grava as relações em JSON. O exemplo Web transmite o JSON da própria execução ao explorador.",
      credit: "Na iniciação científica da UFF, iniciei a implementação para Godot com o Prof. Troy Costa Kohwalter. Minha integração incorporada inclui o núcleo em GDScript, o addon de editor e o projeto de exemplo. O framework PinG tem autoria coletiva. O explorador Web, o adaptador do navegador e os testes da vitrine receberam assistência de IA.",
      result: "O cenário de referência exportou 21 vértices e 20 relações. Os testes de navegador exercitaram a captura real por teclado e toque e a navegação da linha do tempo. O exemplo jogável requer WebGL 2 e WebAssembly. A coleta depende da instrumentação configurada."
    },
    en: {
      category: "Applied research · UFF", alt: "Playable Godot sample showing the coin-collection scene",
      note: "The Godot addon is the research contribution. The Web explorer is an AI-assisted showcase.",
      intro: "A research tool for tracing how actions, game objects, and state changes relate during a gameplay session.",
      problem: "A chronological log can show that a player collected a coin. Provenance links the event to its object, signal, and method, helping researchers investigate the session and inspect what their instrumentation covers.",
      flow: ["Godot scene", "Configured capture", "Typed graph", "JSON and inspection"],
      decision: "PinGODOT Manager configures which properties, signals, and instrumented methods to capture. The core represents agents, activities, and entities as a graph and exports their relationships to JSON. The Web sample passes data from the running game to the explorer.",
      credit: "I co-initiated the Godot implementation with Prof. Troy Costa Kohwalter during undergraduate research at UFF. My merged integration includes the GDScript core, editor addon, and sample project. PinG itself is a team research framework. The Web explorer, browser adapter, and showcase tests received AI assistance.",
      result: "The reference scenario exported 21 vertices and 20 relationships. Browser tests exercised live keyboard and touch capture and timeline navigation. The playable sample requires WebGL 2 and WebAssembly. Capture coverage depends on the configured instrumentation."
    }
  },
  {
    id: "mediavault", name: "MediaVault", demo: "https://mediavault-x9ay.onrender.com/",
    image: "mediavault.png", tags: ["React", "TypeScript", "Java", "Spring Boot", "TiDB"],
    pt: {
      category: "Desenvolvimento full-stack",
      alt: "Captura da demonstração MediaVault com a pesquisa de Matrix e o painel de elenco aberto",
      note: "A primeira visita após um período de inatividade pode demorar.",
      intro: "Catálogo de filmes e séries com dados da TMDB, pesquisa, favoritos e carrinho por conta.",
      problem: "O MediaVault reúne detalhes de títulos, elenco, episódios e disponibilidade por provedor e permite organizar uma lista pessoal.",
      flow: ["React", "Nginx e Spring Boot", "TMDB e seu CDN", "TiDB Cloud"],
      decision: "O Nginx serve a interface e encaminha a API na mesma origem HTTPS. O Spring Boot protege as sessões e persiste contas, favoritos e carrinho via JPA. MySQL 8.4 é usado no ambiente local e TiDB Cloud na demonstração.",
      credit: "Sou o responsável pela manutenção do MediaVault. Implementei o carrinho no frontend e no backend e contribuí com favoritos, navegação e administração. A recuperação da interface, segurança, testes e perfil de hospedagem receberam assistência de IA. Eu configurei e fiz a implantação inicial.",
      result: "A demonstração foi validada com o catálogo real, busca, filtros, paginação, elenco, temporadas e contas de teste. O carrinho é uma simulação sem pagamentos. Dados e imagens são fornecidos pela TMDB. Disponibilidade por provedor fornecida pelo JustWatch."
    },
    en: {
      category: "Full-stack development",
      alt: "Live MediaVault capture showing Matrix search and the cast details dialog",
      note: "The first visit after inactivity can take longer.",
      intro: "A film and TV catalog with live TMDB data, search, favorites, and account-specific carts.",
      problem: "MediaVault brings together title details, cast, episodes, and streaming availability so visitors can find and organize titles.",
      flow: ["React", "Nginx and Spring Boot", "TMDB and its CDN", "TiDB Cloud"],
      decision: "Nginx serves the interface and proxies the API on the same HTTPS origin. Spring Boot secures sessions and persists accounts, favorites, and carts through JPA. Local deployments use MySQL 8.4, and the demo uses TiDB Cloud.",
      credit: "I maintain MediaVault. I implemented the cart across the frontend and backend and contributed to favorites, navigation, and administration. Interface recovery, security hardening, tests, and the hosting profile received AI assistance. I configured and performed the initial deployment.",
      result: "The demo was tested with a live catalog, search, filters, pagination, cast, seasons, and test accounts. The cart simulates checkout without payments. TMDB supplies title data and images. JustWatch supplies streaming availability."
    }
  },
  {
    id: "sessao-aberta", featured: false, name: "Sessão Aberta", repo: git + "Desenvolvimento_Web", demo: pages + "Desenvolvimento_Web/",
    image: "sessao", tags: ["Next.js", "React", "TypeScript"],
    evidence: { url: git + "Desenvolvimento_Web/commit/c9c154c", pt: "Implementação acadêmica original", en: "Original coursework implementation" },
    pt: {
      category: "Frontend", alt: "Catálogo Sessão Aberta com busca, gêneros e cartões de filmes e séries",
      intro: "Catálogo responsivo de filmes e séries, com filtros, páginas de detalhes e lista pessoal salva no navegador.",
      problem: "A proposta original da disciplina era navegar por um catálogo de títulos. A versão atual completa a experiência com pesquisa, filtros e rotas de detalhes, usando um acervo fictício.",
      flow: ["Catálogo local", "Rotas pré-renderizadas", "Filtros React", "Lista no navegador"],
      decision: "O Next.js exporta páginas estáticas e o React mantém a interação no cliente. A lista usa localStorage e sincroniza mudanças entre abas. O catálogo trabalha com dados e imagens versionados.",
      credit: "Participei das versões acadêmicas em HTML, CSS e Bootstrap. O catálogo Sessão Aberta, a exportação em Next.js, a lista e a suíte de testes foram implementados na modernização assistida por IA.",
      result: "O roteiro Playwright verificou pesquisa, filtros, detalhes e persistência da lista. A auditoria axe cobriu três telas. A lista é local ao navegador e o catálogo trabalha com títulos fictícios."
    },
    en: {
      category: "Frontend", alt: "Sessão Aberta catalog showing search, genre filters, and film and series cards",
      intro: "A responsive film and TV catalog with filters, detail pages, and a watchlist saved in the browser.",
      problem: "The original coursework explored browsing a catalog. The current version completes that journey with search, filters, and detail routes using a fictional collection.",
      flow: ["Local catalog", "Pre-rendered routes", "React filters", "Browser watchlist"],
      decision: "Next.js exports static pages and React handles client interactions. The watchlist uses localStorage and synchronizes changes across tabs. Catalog data and images are versioned with the application.",
      credit: "I contributed to the original HTML, CSS, and Bootstrap coursework. The Sessão Aberta catalog, Next.js export, watchlist, and test suite were delivered in an AI-assisted update.",
      result: "Playwright covered search, filters, details, and watchlist persistence. Axe checks covered three screens. The watchlist is local to the browser, and the catalog uses fictional titles."
    }
  },
  {
    id: "modelador-geometrico", name: { pt: "Modelador Geométrico", en: "Geometric Modeler" },
    repo: git + "Modelador_Geometrico", demo: pages + "Modelador_Geometrico/", image: "model", tags: ["Python", "PyQt5", "OpenGL"],
    evidence: { url: git + "Modelador_Geometrico/commit/8133b80", pt: "Versão acadêmica do modelador", en: "Original academic modeler" },
    pt: {
      category: "Geometria computacional", alt: "Captura do renderizador desktop original com um contorno quadrado e nós de uma malha planar",
      note: "A captura vem do renderizador desktop. A versão Web é uma adaptação assistida por IA.",
      intro: "Editor de polígonos e malhas planares com interface Python/OpenGL e uma adaptação interativa para o navegador.",
      problem: "Visualizar como um contorno se transforma em uma malha torna mais fácil inspecionar a topologia e verificar a geometria exportada.",
      flow: ["Contorno", "Malha planar", "PyQt5 e OpenGL", "Exportação JSON"],
      decision: "A interface desktop permite editar a geometria e visualizar a malha com OpenGL. A adaptação Web comparou os resultados da geração em JavaScript aos resultados Python em casos de referência.",
      credit: "Meu histórico no trabalho acadêmico inclui a interface e a implementação do modelador. O repositório preserva os créditos das estruturas e dependências. A adaptação Web, os testes de equivalência e o empacotamento foram desenvolvidos com assistência de IA.",
      result: "Sete cenários compararam a geometria Python com a versão JavaScript. Também foram exercitados zoom, rotação, entradas inválidas e exportação. A geometria continua planar. A demo Web está disponível."
    },
    en: {
      category: "Computational geometry", alt: "Original desktop renderer showing a square outline and planar mesh nodes",
      note: "The capture is from the desktop renderer. The Web version is an AI-assisted adaptation.",
      intro: "A polygon and planar mesh editor with a Python/OpenGL interface and an interactive browser adaptation.",
      problem: "Seeing how an outline becomes a mesh makes it easier to inspect topology and verify the exported geometry.",
      flow: ["Outline", "Planar mesh", "PyQt5 and OpenGL", "JSON export"],
      decision: "The desktop interface edits geometry and renders the mesh with OpenGL. Reference scenarios compare JavaScript geometry generation with the Python implementation.",
      credit: "My coursework history includes the desktop interface and modeler implementation. The repository preserves attribution for the underlying structures and dependencies. The Web adaptation, parity checks, and packaging received AI assistance.",
      result: "Seven scenarios compared Python and JavaScript geometry. Tests also exercised zoom, rotation, invalid inputs, and export. The geometry remains planar. The Web demo is available."
    }
  },
  {
    id: "netaudit", name: "NetAudit", repo: git + "NetAudit", demo: pages + "NetAudit/", image: "audit", tags: ["Python", "TCP/IP", "JavaScript"],
    evidence: { url: git + "NetAudit/commit/d9764eb", pt: "Primeira implementação da CLI", en: "Initial CLI implementation" },
    pt: {
      category: "Python e redes", alt: "Visualizador NetAudit com gráficos de portas e classificações de risco",
      note: "A CLI é o projeto original em equipe. O visualizador Web é um complemento assistido por IA.",
      intro: "CLI Python para inventário TCP autorizado e visualizador passivo que importa relatórios localmente.",
      problem: "Uma revisão de serviços precisa registrar o escopo, os resultados de conexão e a diferença entre uma resposta observada e um resultado inconclusivo.",
      flow: ["CLI Python", "Observações TCP", "Relatório TXT", "Visualizador passivo"],
      decision: "A CLI grava um TXT com os resultados do teste. O visualizador valida o arquivo no navegador e oferece filtros e download de JSON. Os exemplos da página são fictícios e estão identificados.",
      credit: "Implementei a primeira CLI e ampliei sua configuração. Lucas Levy refatorou a coleta e a formatação. O visualizador, os testes e os ajustes de validação foram feitos com assistência de IA.",
      result: "Um relatório real de uma conexão em loopback foi importado na versão pública. As classificações usam números de porta como heurística. O visualizador processa arquivos de até 1 MiB e não faz sondagens."
    },
    en: {
      category: "Python and networking", alt: "NetAudit viewer showing port and rule-based risk breakdowns",
      note: "The CLI is the original team project. The Web viewer is an AI-assisted companion.",
      intro: "A Python CLI for authorized TCP inventory and a passive viewer that imports reports locally.",
      problem: "A service review needs to document the scope, connection outcomes, and the difference between an observed response and an inconclusive result.",
      flow: ["Python CLI", "TCP observations", "TXT report", "Passive viewer"],
      decision: "The CLI writes observations to a text report. The viewer validates the file in the browser and offers filtering and JSON export. Its examples are clearly labeled as fictional.",
      credit: "I implemented the initial CLI and expanded its configuration. Lucas Levy refactored collection and formatting. The viewer, tests, and input safeguards were developed with AI assistance.",
      result: "The published viewer imported a real report from a single loopback connection. Risk labels are port-based heuristics. The viewer processes files up to 1 MiB and performs no probes."
    }
  },
  {
    id: "programacao-paralela", name: { pt: "Programação Paralela", en: "Parallel Programming Lab" },
    repo: git + "Laboratorio-de-Programacao-Paralela", tags: ["C", "OpenMP", "MPI"], visual: "benchmark",
    evidence: { url: git + "Laboratorio-de-Programacao-Paralela/actions/runs/47718630091", pt: "Execução e CSV do benchmark", en: "Benchmark run and CSV" },
    pt: {
      category: "Sistemas e concorrência",
      intro: "Experimentos em C com ordenação paralela, troca de mensagens e medições reproduzíveis.",
      problem: "O laboratório explora o custo de coordenar trabalho entre threads e processos, usando ordenação e contagem de primos como problemas de referência.",
      flow: ["C", "OpenMP e MPI", "Resultados de referência", "Medição por configuração"],
      decision: "A ordenação odd-even mantém pares disjuntos dentro de cada fase. O MPI compara distribuição estática e atribuição dinâmica de lotes. Os envios prontos exigem que a recepção correspondente já esteja registrada.",
      credit: "Publiquei os exercícios originais de ordenação, MPI/OpenMP e SIMD. As correções de sincronização, as verificações de CI e o benchmark receberam assistência de IA.",
      result: "A CI verificou 19 modos MPI. A 2.000 elementos, duas threads tiveram speedup de 0,50× sobre uma thread no mesmo algoritmo odd-even. A 10.000, o resultado foi 1,04×. São medianas de sete medições por configuração em uma VM com quatro CPUs lógicas."
    },
    en: {
      category: "Systems and concurrency",
      intro: "C experiments in parallel sorting, message passing, and reproducible benchmarking.",
      problem: "The lab explores the cost of coordinating work across threads and processes using sorting and prime counting as reference problems.",
      flow: ["C", "OpenMP and MPI", "Reference results", "Per-configuration timing"],
      decision: "Odd-even sorting uses disjoint pairs in each phase. The MPI exercise compares static distribution with dynamic work allocation. Ready sends require a matching receive to be posted first.",
      credit: "I published the original sorting, MPI/OpenMP, and SIMD exercises. The synchronization fixes, CI checks, and benchmark received AI assistance.",
      result: "CI verified 19 MPI modes. At 2,000 elements, two threads reached 0.50× speedup over one thread on the same odd-even algorithm. At 10,000 elements, the result was 1.04×. These are medians of seven trials per configuration on a four-logical-CPU VM."
    }
  },
  {
    id: "banco-de-dados-ii", name: { pt: "Banco de Dados II", en: "Database Systems II" },
    repo: git + "Trabalho-em-Grupo-T1-BD2", tags: ["PostgreSQL", "SQL", "PL/pgSQL"], visual: "schema",
    evidence: { url: git + "Trabalho-em-Grupo-T1-BD2/actions/runs/47719025844", pt: "CI com PostgreSQL 16", en: "PostgreSQL 16 CI run" },
    pt: {
      category: "Dados e backend",
      intro: "Trabalho em equipe sobre modelagem relacional, metadados, regras de integridade e transações no PostgreSQL.",
      problem: "Alterações em itens de fatura precisam preservar totais e relações. O trabalho usa o banco de exemplo Chinook para testar regras e consultar metadados de esquema.",
      flow: ["Chinook", "Chaves e consultas", "Triggers e procedures", "Verificação e rollback"],
      decision: "Chaves estrangeiras protegem referências. Restrições garantem unicidade, e triggers atualizam totais e validam transições. A suíte executa em um PostgreSQL descartável e usa rollback.",
      credit: "Meu trabalho original inclui a configuração inicial, listagem de índices e geração de DDL. Os colegas têm contribuições próprias nas procedures e triggers. A suíte e os ajustes de integridade receberam assistência de IA.",
      result: "A CI testou sete transições de fatura, seis cenários de totais, permissões, referências e rollback. As verificações transacionais foram executadas em uma sessão."
    },
    en: {
      category: "Data and backend",
      intro: "A team project on relational modeling, metadata, integrity rules, and transactions in PostgreSQL.",
      problem: "Invoice line changes must preserve totals and relationships. The project uses the Chinook sample database to test business rules and query schema metadata.",
      flow: ["Chinook", "Keys and queries", "Triggers and procedures", "Checks and rollback"],
      decision: "Foreign keys protect references. Constraints enforce uniqueness, and triggers maintain totals and validate state transitions. The checks run in a disposable PostgreSQL instance and roll back their changes.",
      credit: "My original work includes setup, index listing, and DDL generation. My teammates contributed procedures and triggers. The expanded regression suite and integrity fixes received AI assistance.",
      result: "CI tested seven invoice transitions, six total scenarios, permissions, references, and rollback. The transaction checks ran in a single session."
    }
  }
];
