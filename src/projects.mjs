import { serviceDesk } from "./servicedesk.mjs";

const git = "https://github.com/Davidlopes99/";
const pages = "https://davidlopes99.github.io/";
export const github = "https://github.com/Davidlopes99";
export const institutional = "https://gems-uff.github.io/ping/";
export const merged = "https://github.com/gems-uff/ping/pull/6";
export const paper = "https://profs.ic.uff.br/~troy/papers/2012_SBGames_PinG.pdf";
export const researchRecord = "https://profs.ic.uff.br/~troy/people/projects.html";
export const pingaPaper = "https://sol.sbc.org.br/index.php/sbgames/article/view/45409";
export const pingaDoi = "https://doi.org/10.5753/sbgames.2026.25552";

export const projects = [
  serviceDesk,
  {
    id: "pingodot", name: "PinGODOT", repo: git + "PinGODOT-Showcase", demo: pages + "PinGODOT-Showcase/coin-rush/", demoPt: pages + "PinGODOT-Showcase/coin-rush/?lang=pt",
    image: "coin-rush-game.webp", imageSize: [1086, 724], thumb: "coin-rush-game-sm.webp", tags: ["Godot 4", "GDScript", "WebAssembly"],
    captures: [
      { image: "coin-rush-game.webp", size: [1086, 724],
        pt: { alt: "Partida de Coin Rush com a nave, as moedas e os obstáculos na arena", caption: "Coin Rush em execução: nave, moedas e obstáculos na arena." },
        en: { alt: "Coin Rush session showing the ship, coins, and hazards in the arena", caption: "Coin Rush running: ship, coins, and hazards in the arena." } },
      { image: "coin-rush-graph.webp", size: [1086, 545],
        pt: { alt: "Grafo nativo do PinGODOT Manager gerado durante uma partida do Coin Rush", caption: "Grafo nativo do PinGODOT Manager gerado durante uma partida do Coin Rush." },
        en: { alt: "Native provenance graph from a Coin Rush session in PinGODOT Manager", caption: "Native provenance graph from a Coin Rush session in PinGODOT Manager." } }
    ],
    evidence: { url: merged, pt: "Contribuição incorporada pela UFF (gems-uff/ping#6)", en: "Merged UFF contribution (gems-uff/ping#6)" },
    references: [
      [pingaDoi, "Artigo SBGames 2026 (primeiro autor) · DOI 10.5753/\u200Bsbgames.2026.25552", "SBGames 2026 paper (first author) · DOI 10.5753/\u200Bsbgames.2026.25552"],
      [pingaPaper, "PinGA: Semi-Automated Provenance Instrumentation for Digital Games · SBC OpenLib", "PinGA: Semi-Automated Provenance Instrumentation for Digital Games · SBC OpenLib"],
      [merged, "Pull request incorporado no repositório institucional da UFF (gems-uff/ping#6)", "Pull request merged into UFF's institutional repository (gems-uff/ping#6)"],
      [pages + "PinGODOT-Showcase/#explorer", "Explorador de grafos no navegador (sem WebGL)", "Browser trace explorer (no WebGL required)"]
    ],
    pt: {
      category: "Pesquisa aplicada · PIBIC/CNPq · UFF",
      differential: "PinGODOT Manager ao vivo no Godot (carregado sob demanda) + explorador independente sem WebGL.", alt: "Partida de Coin Rush com a nave, as moedas e os obstáculos na arena",
      note: "Bilíngue (PT/EN), carregamento sob demanda e contingência automática sem WebGL 2.",
      intro: "Ferramenta de pesquisa científica (PIBIC/CNPq UFF · primeiro autor no SBGames 2026) que conecta ações, sinais e estados de jogo a grafos PROV-DM.",
      problem: "Um registro cronológico informa que o jogador coletou uma moeda. A proveniência conecta o evento ao objeto (Agent), ao sinal ou método (Activity) e ao estado produzido (Entity) por meio de arestas causais direcionadas, permitindo depurar partidas e verificar a cobertura da instrumentação.",
      features: [
        "Coleta configurável de sinais, métodos e propriedades no Godot 4 via AutoCollector e grafo tipado PROV-DM via ProvenanceController.",
        "PinGODOT Manager integrado abaixo do Coin Rush (abas AutoCollector, Grafo e Estatísticas, linha do tempo, agrupamento e exportação JSON).",
        "Vitrine Web bilíngue (PT/EN) com carregamento sob demanda (Opção A), progresso por bytes, recuperação após falhas e contingência automática sem WebGL 2.",
        "Explorador de grafos independente no navegador (até 5.000 vértices e 20.000 relações) com zoom/pan preservados ao redimensionar a janela."
      ],
      flow: ["Cena Godot", "AutoCollector", "Grafo PROV-DM", "JSON, Manager e Web"],
      decision: "No Coin Rush, o AutoCollector observa sinais de jogabilidade e propriedades selecionadas, enquanto o ProvenanceController constrói o grafo direcionado e o ProvenanceExporter serializa o JSON. O PinGODOT Manager roda no painel inferior dentro do mesmo runtime Godot, e a vitrine Web carrega o motor sob demanda (Opção A), exibe progresso por bytes, oferece recuperação após falha e direciona navegadores sem WebGL 2 ao Explorador de Grafos independente com preservação de zoom e posição ao redimensionar.",
      credit: "Como bolsista PIBIC/CNPq na UFF (set/2024–out/2025) sob orientação do Prof. Troy Costa Kohwalter, co-iniciei a implementação em Godot 4, desenvolvi o núcleo em GDScript, o addon editor PinGODOT_manager e o exemplo integrados pelo PR gems-uff/ping#6, e assinei como primeiro autor o artigo no SBGames 2026 (DOI 10.5753/\u200Bsbgames.2026.25552). O PinG é um projeto institucional coletivo da UFF.",
      aiSupport: "O empacotamento Web do PinGODOT-Showcase — separação em SubViewport, controles por toque, carregamento sob demanda, fallback WebGL 2, tradução PT/EN e testes Playwright — recebeu apoio posterior de IA, preservando integralmente o jogo original, o núcleo de proveniência, o formato JSON e as licenças.",
      aiVerification: "Validado na CI Linux (#52650633958: 4 unitários + 19 Playwright), nos 3 motores (Chromium, Firefox e WebKit), 6 larguras (320–1920 px), axe-core (0 violações) e partidas reais com exportação JSON na URL pública.",
      nextStep: "Mediria o custo da coleta em sessões mais longas e ampliaria os testes de regressão nativos no editor Godot para instrumentação automática de sinais.",
      result: "Publicação no GitHub Pages (30/12/2026): carregamento inicial de /coin-rush/ reduzido de 9,83 MB para 140,7 KB (-98,6%, 0 B de WebAssembly antes do clique); Lighthouse Mobile subiu de 64 para 97 e Desktop de 66 para 99 (CLS 0, Acessibilidade e SEO 100), com a página principal preservando 100/100/100/100. Após o clique, o motor real Godot 4.6 inicia em 3,28 s frio (2,38 s aquecido), registra eventos reais (dash_used, coin_collected, score_changed) e exporta JSON PinGODOT com integridade SHA-256 comprovada nos binários originais."
    },
    en: {
      category: "Applied research · PIBIC/CNPq · UFF",
      differential: "Live PinGODOT Manager inside Godot (loaded on demand) and a browser trace explorer that works without WebGL.", alt: "Coin Rush session showing the ship, coins, and hazards in the arena",
      note: "Bilingual (PT/EN), loaded on demand, with automatic fallback when WebGL 2 is unavailable.",
      intro: "Undergraduate research tool (PIBIC/CNPq at UFF · SBGames 2026 first author) that turns gameplay actions, signals, and state changes into directed PROV-DM graphs.",
      problem: "A chronological log only records that a player collected a coin. Provenance links that event to the object (Agent), triggered signal or method (Activity), and resulting state (Entity) through directed causal edges, making it easier to debug sessions and verify instrumentation coverage.",
      features: [
        "Configurable capture of Godot 4 signals, methods, and properties via AutoCollector and typed PROV-DM graph construction via ProvenanceController.",
        "Integrated PinGODOT Manager below Coin Rush (AutoCollector, Graph, and Statistics tabs, timeline scrubbing, grouping, and JSON export).",
        "Bilingual (PT/EN) Web showcase with on-demand loading (Option A), byte-level progress, error retry, and automatic fallback when WebGL 2 is unavailable.",
        "Standalone browser Trace Explorer (up to 5,000 vertices and 20,000 edges) preserving user zoom and pan across viewport resizes."
      ],
      flow: ["Godot scene", "AutoCollector", "PROV-DM graph", "JSON, Manager & Web"],
      decision: "In Coin Rush, AutoCollector observes selected gameplay signals and properties while ProvenanceController builds the directed graph and ProvenanceExporter serializes PinGODOT JSON. PinGODOT Manager runs in the lower panel inside the same Godot runtime, and the Web showcase loads the engine on demand (Option A), shows byte-level progress with error retry, and directs browsers without WebGL 2 to the independent Trace Explorer with resize-safe pan and zoom.",
      credit: "As a PIBIC/CNPq undergraduate research scholar at UFF (Sep 2024 – Oct 2025) advised by Prof. Troy Costa Kohwalter, I co-initiated the Godot 4 implementation, built the GDScript provenance core, PinGODOT_manager editor addon, and sample merged via PR gems-uff/ping#6, and served as first author of the SBGames 2026 paper (DOI 10.5753/\u200Bsbgames.2026.25552). PinG is a collaborative institutional research project at UFF.",
      aiSupport: "The Web packaging in PinGODOT-Showcase—SubViewport layout, touch controls, on-demand launcher, WebGL 2 fallback, PT/EN localization, and Playwright tests—received later AI assistance while preserving the original game, provenance core, JSON format, and licenses.",
      aiVerification: "Verified on Linux CI (#52650633958: 4 unit + 19 Playwright tests), across 3 browser engines (Chromium, Firefox, WebKit), 6 widths (320–1920 px), axe-core (0 violations), and live gameplay sessions with JSON export on GitHub Pages.",
      nextStep: "I would measure capture overhead in longer sessions and expand native Godot editor regression tests for automated signal instrumentation.",
      result: "Live GitHub Pages deployment (Dec 30, 2026): initial /coin-rush/ transfer dropped from 9.83 MB to 140.7 KB (-98.6%, 0 B WebAssembly before click); Lighthouse Mobile jumped from 64 to 97 and Desktop from 66 to 99 (CLS 0, Accessibility and SEO 100), while the root page maintained 100/100/100/100. After clicking launch, the real Godot 4.6 runtime starts in 3.28 s cold (2.38 s warm), captures live events (dash_used, coin_collected, score_changed), and exports PinGODOT JSON with SHA-256 verified unchanged original binaries."
    }
  },
  {
    id: "mediavault", name: "MediaVault", demo: "https://mediavault-x9ay.onrender.com/",
    image: "mediavault.webp", imageSize: [1440, 980], thumb: "mediavault-sm.webp", tags: ["Java", "Spring Boot", "React", "TypeScript", "TiDB"],
    video: "/videos/mediavault-demo.webm",
    backend: {
      relations: [["usuario", "favoritos", "usuario_id"], ["usuario", "carrinho", "usuario_id"]],
      routes: [
        ["GET /api/catalog/**", { pt: "Consulta títulos e detalhes na TMDB pelo backend.", en: "Looks up TMDB titles and details through the backend." }],
        ["GET /api/auth/csrf", { pt: "Obtém o token e o nome do cabeçalho esperado.", en: "Returns the token and the expected header name." }],
        ["POST /api/auth/login", { pt: "Autentica e renova o identificador de sessão.", en: "Authenticates the user and rotates the session ID." }],
        ["POST /api/auth/logout", { pt: "Encerra a sessão.", en: "Ends the session." }],
        ["POST /api/favoritos", { pt: "Salva um título para a conta autenticada.", en: "Saves a title for the signed-in account." }],
        ["POST /api/carrinho", { pt: "Adiciona um item ao carrinho da conta autenticada.", en: "Adds an item to the signed-in account's cart." }]
      ]
    },
    pt: {
      category: "Full-stack · Trabalho em equipe (repositório privado)",
      differential: "Backend Java/Spring Boot (sessões, CSRF, JPA/TiDB Cloud); otimização em produção elevou o Lighthouse mobile de 43 para 89 (desktop 95, CLS 0).",
      note: "Hospedagem gratuita no Render (o 1º acesso após repouso pode levar ~1 min).",
      alt: "Captura da demonstração MediaVault com a pesquisa de Matrix e o painel de elenco aberto",
      intro: "Catálogo full-stack de filmes e séries (TMDB) no qual desenvolvi carrinho, API de favoritos, administração de usuários, cadastro, login e persistência relacional.",
      problem: "O MediaVault reúne busca e detalhes de filmes e séries (elenco, temporadas e provedores) com persistência individual de favoritos e carrinho por conta autenticada.",
      features: [
        "Cadastro, login e logout com sessões no servidor (HttpOnly, Secure, SameSite=Lax), rotação de sessão e proteção CSRF.",
        "API de favoritos e carrinho por conta autenticada com suporte a filmes e séries, controle de quantidades e persistência relacional via JPA.",
        "Catálogo ao vivo via proxy backend para a API da TMDB com cache com expiração, divisão de código por rotas e CLS 0.",
        "Administração de usuários (restrita na instância pública) e layout responsivo verificado de 320 a 1920 px."
      ],
      flow: ["React", "Nginx e Spring Boot", "TMDB e seu CDN", "TiDB Cloud"],
      decision: "O Nginx entrega o React e encaminha /api na mesma origem HTTPS, simplificando cookies e evitando CORS. Sessões no servidor permitem invalidar o login no logout com rotação de identificador e validação CSRF em escritas. O backend encapsula a API da TMDB com cache em memória com expiração e proteção de concorrência, enquanto o frontend usa divisão de código por rotas, dimensões estáveis para imagens/carrosséis (CLS 0) e validação responsiva. Docker Compose reproduz Nginx, Spring Boot e MySQL 8.4 localmente, e a produção roda no Render Free com TiDB Cloud.",
      dataModel: "Uma conta pode ter vários favoritos e itens de carrinho. As duas tabelas usam uma chave estrangeira para o usuário e uma restrição única com usuario_id, tmdb_id e media_type. Os detalhes dos títulos vêm da TMDB.",
      credit: "Na implementação original em equipe, desenvolvi o carrinho, a API de favoritos, a administração de usuários, o cadastro, o login e a persistência relacional em MySQL/JPA, além da navegação do catálogo em React (com contribuição de colega na primeira versão da página de usuário). Mantive a aplicação, conduzi a recuperação da interface original e publiquei a versão atual no Render Free com TiDB Cloud, preservando o repositório privado.",
      aiSupport: "Nas modernizações posteriores assistidas por IA, recuperei o proxy backend da TMDB, reforcei sessões/CSRF, configurei Docker/CI, otimizei frontend e JVM (Lighthouse mobile 43 → 89) e ampliei a suíte de regressão cross-browser.",
      aiVerification: "Validação na CI (5/5 jobs aprovados incluindo MySQL 8.4 e TiDB 8.5.3), Playwright em Chromium, Firefox e WebKit (28/28 execuções) e auditoria na URL pública do Render Free.",
      result: "Produção no Render Free + TiDB Cloud (revisão bb318c1): Lighthouse Mobile evoluiu de 43 para 89 e Desktop para 95, com Acessibilidade 100, SEO 100, CLS 0,000 e 0 px de overflow nas 42 combinações (7 rotas × 6 larguras de 320 a 1920 px) com 20 itens reais da TMDB. O tempo de inicialização após inatividade reduziu cerca de 31% (138–143 s para 84–94 s) preservando autenticação, CSRF e isolamento entre contas. O carrinho simula compras sem pagamentos.",
      nextStep: "Adicionaria métricas de latência por rota e por dependência para separar a inicialização a frio do tempo de resposta da TMDB e do banco.",
      videoDescription: "Gravação do catálogo público. O vídeo percorre a página de filmes, pesquisa Matrix e abre os detalhes e o elenco. Sem áudio."
    },
    en: {
      category: "Full-stack · Team project (private repository)",
      differential: "Java/Spring Boot backend (sessions, CSRF, JPA/TiDB Cloud); performance tuning raised mobile Lighthouse from 43 to 89 (desktop 95, CLS 0).",
      note: "Free Render hosting (first visit after sleep may take ~1 min).",
      alt: "Live MediaVault capture showing Matrix search and the cast details dialog",
      intro: "Full-stack film and TV catalog (TMDB) where I built the shopping cart, favorites API, user administration, registration, sign-in, and relational persistence.",
      problem: "MediaVault combines search and rich title metadata (cast, seasons, and streaming providers) with per-account favorites and cart persistence.",
      features: [
        "Registration, sign-in, and sign-out backed by server-side sessions (HttpOnly, Secure, SameSite=Lax), session rotation, and CSRF checks.",
        "Per-account favorites API and shopping cart supporting movies and TV series, quantity limits, and relational persistence via JPA.",
        "Live TMDB catalog proxied through Spring Boot with bounded expiration caching, route code splitting, and zero layout shift (CLS 0).",
        "User administration (restricted in the public demo) and responsive layout verified from 320 to 1920 px."
      ],
      flow: ["React", "Nginx and Spring Boot", "TMDB and its CDN", "TiDB Cloud"],
      decision: "Nginx serves React and proxies /api on one HTTPS origin, simplifying cookies and avoiding CORS. Server-side sessions invalidate login on sign-out with session ID rotation and CSRF checks on writes. The backend proxies TMDB with bounded expiration caching, while the frontend applies route code splitting and fixed image/carousel dimensions (CLS 0). Docker Compose reproduces Nginx, Spring Boot, and MySQL 8.4 locally, and production runs on Render Free with TiDB Cloud.",
      dataModel: "An account can have many favorites and cart items. Both tables have a foreign key to the user and a unique constraint on usuario_id, tmdb_id, and media_type. Title details come from TMDB.",
      credit: "In the original team implementation, I built the shopping cart, favorites API, user administration, sign-up, login, and MySQL/JPA relational persistence, alongside React catalog navigation (with a teammate contributing to the initial user page). I maintain the application, recovered the original interface, and deployed the current version on Render Free with TiDB Cloud while keeping the repository private.",
      aiSupport: "In later AI-assisted modernizations, I restored the backend TMDB proxy, hardened sessions/CSRF, configured Docker/CI, optimized frontend and JVM performance (mobile Lighthouse 43 → 89), and expanded cross-browser regression tests.",
      aiVerification: "Verified on CI (5/5 jobs green including MySQL 8.4 and TiDB 8.5.3), Playwright across Chromium, Firefox, and WebKit (28/28 runs), and live Render Free audits.",
      result: "Live Render Free + TiDB Cloud deployment (commit bb318c1): Lighthouse Mobile rose from 43 to 89 and Desktop reached 95, with Accessibility 100, SEO 100, CLS 0.000, and 0 px horizontal overflow across all 42 checks (7 routes × 6 widths from 320 to 1920 px) with 20 live TMDB items. Cold-start time after sleep dropped by ~31% (138–143 s to 84–94 s) while preserving authentication, CSRF, and cross-account isolation. The cart simulates checkout without real payments.",
      nextStep: "I would add per-route and dependency latency metrics to distinguish cold starts from TMDB and database delays.",
      videoDescription: "Recording of the public catalog. It opens the movies page, searches for Matrix, and opens its details and cast. No audio."
    }
  },
  {
    id: "sessao-aberta", featured: false, name: "Sessão Aberta", repo: git + "Desenvolvimento_Web", demo: pages + "Desenvolvimento_Web/",
    image: "sessao", tags: ["Next.js", "React", "TypeScript"],
    evidence: { url: git + "Desenvolvimento_Web/commit/c9c154c", pt: "Implementação acadêmica original", en: "Original coursework implementation" },
    pt: {
      category: "Frontend",
      differential: "Exportação estática com Next.js; a lista pessoal sincroniza mudanças entre abas do navegador.", alt: "Catálogo Sessão Aberta com busca, gêneros e cartões de filmes e séries",
      intro: "Catálogo responsivo de filmes e séries, com filtros, páginas de detalhes e lista pessoal salva no navegador.",
      problem: "A proposta original da disciplina era navegar por um catálogo de títulos. A versão atual completa a experiência com pesquisa, filtros e rotas de detalhes, usando um acervo fictício.",
      flow: ["Catálogo local", "Rotas pré-renderizadas", "Filtros React", "Lista no navegador"],
      decision: "O Next.js exporta páginas estáticas e o React mantém a interação no cliente. A lista usa localStorage e sincroniza mudanças entre abas. O catálogo trabalha com dados e imagens versionados.",
      credit: "Participei das versões acadêmicas do catálogo em HTML, CSS e Bootstrap.",
      aiSupport: "Sessão Aberta é uma modernização feita com apoio de IA, incluindo a versão em Next.js, a lista pessoal e os testes.",
      result: "O roteiro Playwright verificou pesquisa, filtros, detalhes e persistência da lista. A auditoria axe cobriu três telas. A lista é local ao navegador e o catálogo trabalha com títulos fictícios.",
      nextStep: "Adicionaria importação e exportação da lista pessoal para permitir a transferência entre navegadores."
    },
    en: {
      category: "Frontend",
      differential: "Static export with Next.js; the watchlist synchronizes changes across browser tabs.", alt: "Sessão Aberta catalog showing search, genre filters, and film and series cards",
      intro: "A responsive film and TV catalog with filters, detail pages, and a watchlist saved in the browser.",
      problem: "The original coursework explored browsing a catalog. The current version completes that journey with search, filters, and detail routes using a fictional collection.",
      flow: ["Local catalog", "Pre-rendered routes", "React filters", "Browser watchlist"],
      decision: "Next.js exports static pages and React handles client interactions. The watchlist uses localStorage and synchronizes changes across tabs. Catalog data and images are versioned with the application.",
      credit: "I contributed to the original HTML, CSS, and Bootstrap catalog coursework.",
      aiSupport: "Sessão Aberta is an AI-assisted update that includes the Next.js version, the watchlist, and automated tests.",
      result: "Playwright covered search, filters, details, and watchlist persistence. Axe checks covered three screens. The watchlist is local to the browser, and the catalog uses fictional titles.",
      nextStep: "I would add watchlist import and export so users can transfer their lists between browsers."
    }
  },
  {
    id: "modelador-geometrico", name: { pt: "Modelador Geométrico", en: "Geometric Modeler" },
    repo: git + "Modelador_Geometrico", webAdaptation: pages + "Modelador_Geometrico/",
    demo: "https://modelador-geometrico.onrender.com/", demoPt: "https://modelador-geometrico.onrender.com/?lang=pt",
    image: "modelador-academico.webp", imageSize: [960, 540], tags: ["Python", "PyQt5", "OpenGL", "Half-edge"],
    evidence: { url: git + "Modelador_Geometrico/tree/6c9763608d7acafc4e5b581fc739ca917607aa55", pt: "Código da versão acadêmica em execução", en: "Source of the running academic version" },
    pt: {
      category: "Geometria computacional · UFF",
      differential: "Topologia half-edge com teste de paridade por raios para decidir quais pontos da grade pertencem ao polígono e gerar a malha.", alt: "Canvas OpenGL da aplicação acadêmica com um polígono côncavo de cinco lados e a malha azul de pontos internos",
      nativeDemo: { title: "Aplicação original em Python e OpenGL", note: "Inicie uma sessão, desenhe um contorno fechado e gere uma malha. O programa roda em um servidor Linux e recebe seus comandos de mouse e teclado. Cada sessão dura até três minutos. O primeiro acesso após um período sem uso pode demorar." },
      captureCaption: "Canvas OpenGL original da aplicação acadêmica, com um polígono côncavo de cinco lados e a malha interna gerada.",
      intro: "Projeto acadêmico de modelagem planar em Python, com desenho de contornos, topologia half-edge e renderização OpenGL.",
      problem: "Visualizar como um contorno se transforma em uma malha torna mais fácil inspecionar a topologia e verificar a geometria exportada.",
      features: [
        "Edição interativa de polígonos planos (côncavos e convexos) com estrutura de dados topológica half-edge.",
        "Geração automática de malha interna por teste de paridade por raios com densidade configurável e exportação JSON da conectividade.",
        "Renderização em OpenGL via PyQt5 acessível tanto em execução local quanto em janela remota isolada (Render Free) + adaptação secundária em JavaScript."
      ],
      flow: ["Contorno", "Topologia half-edge", "Amostragem da face", "OpenGL e JSON"],
      decision: "O controlador half-edge insere segmentos e conecta as metades orientadas às faces. O teste de paridade por raios decide quais posições da grade pertencem ao polígono. Os pontos internos e suas ligações são exportados em JSON. A janela PyQt5 desenha a face triangulada e a malha com OpenGL.",
      credit: "Desenvolvi o Modelador como trabalho de Programação Científica na UFF. A aplicação acadêmica em Python, PyQt5 e OpenGL permite desenhar contornos, gerar malhas e exportar a conectividade. O histórico do repositório registra as contribuições.",
      aiSupport: "Usei apoio de IA para disponibilizar a aplicação original no navegador, ampliar os testes, atualizar controles desktop e preparar a adaptação Web e o pacote Windows.",
      aiVerification: "O visualizador remoto foi testado no navegador com desenho de contorno, exportação JSON e sessões independentes.",
      nextStep: "Compararia a busca original de vizinhos com a abordagem indexada em malhas de diferentes densidades e validaria a conectividade nos dois caminhos.",
      result: "A interface acadêmica exibida aqui foi testada com desenho de um polígono de cinco lados, três densidades de malha e exportação JSON. A adaptação em JavaScript fica disponível para explorar a geometria no navegador. A rotação da adaptação é uma operação de câmera; a malha é planar."
    },
    en: {
      category: "Computational geometry · UFF",
      differential: "Half-edge topology with an odd-even ray-casting test to identify interior grid points and generate planar meshes.", alt: "Original academic OpenGL canvas showing a five-sided concave polygon and its blue interior mesh points",
      nativeDemo: { title: "Original Python and OpenGL application", note: "Start a session, draw a closed outline, and generate a mesh. The application runs on a Linux server and accepts mouse and keyboard input. Each session lasts up to three minutes. The first visit after a period of inactivity can take longer." },
      captureCaption: "Original academic OpenGL canvas showing a five-sided concave polygon and its generated interior mesh.",
      intro: "A coursework project for planar modeling in Python, with contour editing, half-edge topology, and OpenGL rendering.",
      problem: "Seeing how an outline becomes a mesh makes it easier to inspect topology and verify the exported geometry.",
      features: [
        "Interactive planar polygon editing (concave and convex contours) backed by half-edge topological data structures.",
        "Automatic interior mesh generation via odd-even ray parity testing with configurable grid density and JSON connectivity export.",
        "PyQt5 + OpenGL rendering available locally and via an isolated remote window (Render Free), plus a labelled secondary JavaScript adaptation."
      ],
      flow: ["Outline", "Half-edge topology", "Face sampling", "OpenGL and JSON"],
      decision: "The half-edge controller inserts segments and connects directed half-edges to faces. An odd-even ray test decides which grid positions fall inside the polygon. Interior points and their connections are exported as JSON. The PyQt5 window uses OpenGL to draw the triangulated face and its mesh.",
      credit: "I developed the modeler for Scientific Programming coursework at UFF. The original Python, PyQt5, and OpenGL application supports drawing contours, generating meshes, and exporting connectivity. The repository history records the contributions.",
      aiSupport: "I used AI support to make the original app accessible in the browser, expand testing, update desktop controls, and prepare the Web adaptation and Windows package.",
      aiVerification: "The remote viewer was tested in a browser with boundary drawing, JSON export, and isolated sessions.",
      nextStep: "I would compare the original neighbor search with indexed lookup across mesh densities and verify connectivity in both paths.",
      result: "The academic interface shown here was tested by drawing a five-sided polygon, generating three mesh densities, and exporting JSON. The JavaScript adaptation remains available for exploring the geometry in a browser. Its camera can rotate the view of a planar mesh."
    }
  },
  {
    id: "netaudit", name: "NetAudit", repo: git + "NetAudit", demo: pages + "NetAudit/", image: "audit", tags: ["Python", "TCP/IP", "JavaScript"],
    evidence: { url: git + "NetAudit/commit/d9764eb", pt: "Primeira implementação da CLI", en: "Initial CLI implementation" },
    pt: {
      category: "Python e redes",
      differential: "O visualizador é passivo: valida o relatório no navegador (até 1 MiB) e não faz sondagens.", alt: "Visualizador NetAudit com gráficos de portas e classificações de risco",
      note: "A CLI é o projeto original em equipe. O visualizador Web é um complemento assistido por IA.",
      intro: "CLI Python para inventário TCP autorizado e visualizador passivo que importa relatórios localmente.",
      problem: "Uma revisão de serviços precisa registrar o escopo, os resultados de conexão e a diferença entre uma resposta observada e um resultado inconclusivo.",
      features: [
        "CLI Python configurável para inventário TCP autorizado com registro estruturado em relatório TXT.",
        "Visualizador Web passivo que valida e importa relatórios localmente no navegador (até 1 MiB) sem disparar sondagens.",
        "Filtros por porta/estado, classificação heurística e exportação do relatório filtrado em JSON."
      ],
      flow: ["CLI Python", "Observações TCP", "Relatório TXT", "Visualizador passivo"],
      decision: "A CLI grava um TXT com os resultados do teste. O visualizador valida o arquivo no navegador e oferece filtros e download de JSON. Os exemplos da página são fictícios e estão identificados.",
      credit: "Implementei a primeira CLI em Python e ampliei suas opções de configuração. Lucas Levy refatorou a coleta e a formatação dos relatórios.",
      aiSupport: "Usei apoio de IA no visualizador Web, nos testes e na validação dos arquivos importados.",
      nextStep: "Versionaria o formato dos relatórios para manter a compatibilidade entre a CLI e o visualizador conforme os campos evoluírem.",
      result: "Um relatório real de uma conexão em loopback foi importado na versão pública. As classificações usam números de porta como heurística. O visualizador processa arquivos de até 1 MiB e não faz sondagens."
    },
    en: {
      category: "Python and networking",
      differential: "Passive browser viewer: validates imported reports locally (up to 1 MiB) without sending network probes.", alt: "NetAudit viewer showing port and rule-based risk breakdowns",
      note: "The CLI is the original team project. The Web viewer is an AI-assisted companion.",
      intro: "A Python CLI for authorized TCP inventory and a passive viewer that imports reports locally.",
      problem: "A service review needs to document the scope, connection outcomes, and the difference between an observed response and an inconclusive result.",
      features: [
        "Configurable Python CLI for authorized TCP inventory outputting structured TXT reports.",
        "Passive browser viewer validating and importing reports locally (up to 1 MiB) without sending network probes.",
        "Port/status filtering, heuristic risk breakdowns, and filtered JSON export."
      ],
      flow: ["Python CLI", "TCP observations", "TXT report", "Passive viewer"],
      decision: "The CLI writes observations to a text report. The viewer validates the file in the browser and offers filtering and JSON export. Its examples are clearly labeled as fictional.",
      credit: "I implemented the first Python CLI and expanded its configuration options. Lucas Levy refactored data collection and report formatting.",
      aiSupport: "I used AI support for the Web viewer, tests, and validation of imported files.",
      nextStep: "I would version the report format to keep the CLI and viewer compatible as the fields evolve.",
      result: "The published viewer imported a real report from a single loopback connection. Risk labels are port-based heuristics. The viewer processes files up to 1 MiB and performs no probes."
    }
  },
  {
    id: "programacao-paralela", name: { pt: "Programação Paralela", en: "Parallel Programming Lab" },
    repo: git + "Laboratorio-de-Programacao-Paralela", tags: ["C", "OpenMP", "MPI"], visual: "benchmark",
    timings: [[2000, 1.133, 2.276], [10000, 16.676, 16.094]],
    evidence: { url: git + "Laboratorio-de-Programacao-Paralela/actions/runs/47718630091", pt: "Execução e CSV do benchmark", en: "Benchmark run and CSV" },
    pt: {
      category: "Sistemas e concorrência",
      differential: "Medições reproduzíveis (medianas de sete execuções) e CI que verifica 19 modos MPI.",
      benchmarkFinding: "Para 2.000 elementos, o custo de sincronizar cada fase supera o ganho. A 10.000, duas threads alcançaram 1,04× neste ensaio.",
      nextStep: "Mediria mais tamanhos entre 2.000 e 10.000 e registraria a dispersão para estimar onde o ganho passa a ser consistente.",
      intro: "Experimentos em C com ordenação paralela, troca de mensagens e medições reproduzíveis.",
      problem: "O laboratório explora o custo de coordenar trabalho entre threads e processos, usando ordenação e contagem de primos como problemas de referência.",
      features: [
        "Implementação em C de ordenação paralela odd-even com OpenMP e comparação entre distribuição estática e dinâmica em MPI.",
        "Suíte automatizada na CI validando 19 modos de comunicação MPI contra saídas de referência.",
        "Benchmark reproduzível com medianas de 7 execuções por configuração registradas em CSV."
      ],
      flow: ["C", "OpenMP e MPI", "Resultados de referência", "Medição por configuração"],
      decision: "A ordenação odd-even mantém pares disjuntos dentro de cada fase. O MPI compara distribuição estática e atribuição dinâmica de lotes. Os envios prontos exigem que a recepção correspondente já esteja registrada.",
      credit: "Publiquei os exercícios originais de ordenação, MPI/OpenMP e SIMD. O repositório reúne os experimentos que apresentei no laboratório de programação paralela.",
      aiSupport: "Usei apoio de IA para revisar a sincronização, automatizar verificações na CI e organizar o benchmark. O CSV preserva as medições de cada execução.",
      result: "A CI verificou 19 modos MPI. A 2.000 elementos, duas threads tiveram speedup de 0,50× sobre uma thread no mesmo algoritmo odd-even. A 10.000, o resultado foi 1,04×. São medianas de sete medições por configuração em uma VM com quatro CPUs lógicas."
    },
    en: {
      category: "Systems and concurrency",
      differential: "Reproducible timing (medians of seven trials) and CI verifying 19 MPI communication modes.",
      benchmarkFinding: "At 2,000 elements, phase synchronization outweighs the benefit. At 10,000, two threads reached 1.04× in this run.",
      nextStep: "I would test more input sizes between 2,000 and 10,000 and report the spread to see when gains become consistent.",
      intro: "C experiments in parallel sorting, message passing, and reproducible performance measurement.",
      problem: "The lab explores the cost of coordinating work across threads and processes using sorting and prime counting as reference problems.",
      features: [
        "C implementations of OpenMP odd-even sorting and MPI static vs. dynamic work distribution.",
        "Automated CI validating 19 MPI communication modes against reference outputs.",
        "Reproducible timing benchmarks reporting medians of 7 trials per configuration in CSV."
      ],
      flow: ["C", "OpenMP and MPI", "Reference results", "Per-configuration timing"],
      decision: "Odd-even sorting uses disjoint pairs in each phase. The MPI exercise compares static distribution with dynamic work allocation. Ready sends require a matching receive to be posted first.",
      credit: "I published the original sorting, MPI/OpenMP, and SIMD exercises from my parallel programming lab.",
      aiSupport: "I used AI support to review synchronization, automate CI checks, and organize the benchmark. The CSV preserves timing from each trial.",
      result: "CI verified 19 MPI modes. At 2,000 elements, two threads reached 0.50× speedup over one thread on the same odd-even algorithm. At 10,000 elements, the result was 1.04×. These are medians of seven trials per configuration on a four-logical-CPU VM."
    }
  },
  {
    id: "banco-de-dados-ii", name: { pt: "Banco de Dados II", en: "Database Systems II" },
    repo: git + "Trabalho-em-Grupo-T1-BD2", tags: ["PostgreSQL", "SQL", "PL/pgSQL"], visual: "schema",
    evidence: { url: git + "Trabalho-em-Grupo-T1-BD2/actions/runs/47719025844", pt: "CI com PostgreSQL 16", en: "PostgreSQL 16 CI run" },
    references: [
      [git + "Trabalho-em-Grupo-T1-BD2/blob/7b986d127afc22ef2b638bbf508b60df13974682/Scripts/Parte1/01_listar_indices.sql", "Consulta ao catálogo de índices (pg_index / pg_class)", "PostgreSQL index catalog query (pg_index / pg_class)"],
      [git + "Trabalho-em-Grupo-T1-BD2/blob/7b986d127afc22ef2b638bbf508b60df13974682/Scripts/Parte1/04_gerar_create_tables.sql", "Geração dinâmica de DDL CREATE TABLE (PL/pgSQL)", "Dynamic CREATE TABLE DDL generator (PL/pgSQL)"],
      [git + "Trabalho-em-Grupo-T1-BD2/blob/7b986d127afc22ef2b638bbf508b60df13974682/Scripts/Parte2/01_regras_semanticas.sql", "Restrições de integridade semântica", "Semantic integrity constraints"],
      [git + "Trabalho-em-Grupo-T1-BD2/blob/7b986d127afc22ef2b638bbf508b60df13974682/Scripts/Parte2/04_trigger_invoice_total.sql", "Trigger de recálculo de totais de fatura", "Invoice total recalculation trigger"]
    ],
    pt: {
      category: "Dados e backend · Trabalho em equipe",
      differential: "Minhas contribuições em SQL: consulta ao catálogo de índices (pg_index) e geração dinâmica de DDL CREATE TABLE, com triggers testados em PostgreSQL 16.",
      intro: "Trabalho em equipe sobre o esquema Chinook no PostgreSQL, no qual implementei consultas ao catálogo de índices e geração automatizada de DDL, junto a triggers e testes com rollback.",
      problem: "Alterações em itens de fatura precisam preservar totais e relações. O trabalho usa o banco de exemplo Chinook para testar regras semânticas e consultar metadados diretamente no catálogo interno do PostgreSQL.",
      features: [
        "Consulta SQL ao catálogo interno do PostgreSQL (pg_index, pg_class, pg_namespace, pg_attribute) para listar índices e colunas.",
        "Função PL/pgSQL (gerar_create_tables) que reconstrói scripts DDL CREATE TABLE a partir dos metadados do esquema.",
        "Triggers e stored procedures em PL/pgSQL garantindo datas de funcionário, unicidade de e-mail e recálculo de totais de fatura.",
        "Testes automatizados em PostgreSQL 16 descartável com verificação de permissões, integridade referencial e rollback."
      ],
      flow: ["Chinook", "Catálogo e DDL", "Triggers e procedures", "Verificação e rollback"],
      decision: "Chaves estrangeiras protegem referências entre employee, customer, invoice, invoice_line e track. Consultas ao catálogo interno inspecionam índices e geram DDL sem depender de ferramentas externas, enquanto triggers e procedures garantem totais e regras semânticas. A suíte executa em um PostgreSQL 16 descartável com rollback.",
      credit: "Fiquei responsável pela configuração inicial do banco, pela consulta SQL ao catálogo de índices (01_listar_indices.sql) e pela função PL/pgSQL de geração de DDL (04_gerar_create_tables.sql). Os colegas contribuíram com procedures e triggers no trabalho em equipe.",
      aiSupport: "Usei apoio de IA para ampliar os testes de regressão na CI e revisar regras de integridade.",
      nextStep: "Testaria duas alterações simultâneas na mesma fatura para verificar como os totais se comportam sob concorrência.",
      result: "A CI testou sete transições de fatura, seis cenários de totais, permissões, referências e rollback em PostgreSQL 16. As verificações transacionais foram executadas em uma sessão."
    },
    en: {
      category: "Data & backend · Team project",
      differential: "My SQL contributions: PostgreSQL index catalog queries (pg_index) and dynamic CREATE TABLE DDL generation, alongside triggers tested on PostgreSQL 16.",
      intro: "Team project on the Chinook PostgreSQL schema where I implemented index catalog queries and automated DDL generation, alongside integrity triggers and rollback tests.",
      problem: "Invoice line changes must preserve totals and relationships. The project uses the Chinook sample database to enforce business rules and query schema metadata directly from PostgreSQL system catalogs.",
      features: [
        "PostgreSQL system catalog SQL query (pg_index, pg_class, pg_namespace, pg_attribute) listing table indexes and columns.",
        "PL/pgSQL function (gerar_create_tables) reconstructing CREATE TABLE DDL scripts from live schema metadata.",
        "PL/pgSQL triggers and procedures enforcing employee date rules, unique customer emails, and invoice total recalculation.",
        "Automated CI verification on disposable PostgreSQL 16 covering permissions, referential integrity, and transaction rollback."
      ],
      flow: ["Chinook", "Catalog & DDL", "Triggers & procedures", "Checks & rollback"],
      decision: "Foreign keys protect references across employee, customer, invoice, invoice_line, and track. System catalog queries inspect indexes and emit DDL without external dump tools, while triggers and procedures maintain invoice totals and semantic rules. The test suite runs on a disposable PostgreSQL 16 instance with rollback.",
      credit: "I handled initial database setup, the SQL index catalog query (01_listar_indices.sql), and the PL/pgSQL DDL generator (04_gerar_create_tables.sql). My teammates contributed procedures and triggers.",
      aiSupport: "I used AI support to expand CI regression coverage and review integrity rules.",
      nextStep: "I would test two concurrent updates to the same invoice to see how totals behave under contention.",
      result: "CI tested seven invoice transitions, six total scenarios, permissions, references, and rollback on PostgreSQL 16. The transaction checks ran in a single session."
    }
  }
];
