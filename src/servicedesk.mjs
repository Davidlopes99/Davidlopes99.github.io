const repo = "https://github.com/Davidlopes99/ServiceDesk-API";
const release = repo + "/releases/tag/v0.1.1";
const pinned = repo + "/blob/b6591bf8f732ec653b812724d8a31fec0a774c41/";
const java = "src/main/java/br/com/davidlopes/servicedesk/";
const tests = "src/test/java/br/com/davidlopes/servicedesk/";
const migrations = "src/main/resources/db/migration/";
const shot = (image, pt, en, size = [1280, 800]) => ({ image, size, pt: { alt: pt, caption: pt }, en: { alt: en, caption: en } });

export const serviceDesk = {
  id: "servicedesk", name: "ServiceDesk API", repo, release, releaseLabel: "v0.1.1",
  demo: "https://servicedesk-api-servicedesk-demo.up.railway.app/",
  image: { pt: "servicedesk-dashboard-pt.png", en: "servicedesk-dashboard-en.png" }, imageSize: [1360, 906],
  thumb: { pt: "servicedesk-dashboard-pt.png", en: "servicedesk-dashboard-en.png" },
  video: "/videos/servicedesk-demo.webm",
  tags: ["Java 21", "Spring Boot", "PostgreSQL", "Spring Security", "React"],
  captures: [
    shot({ pt: "servicedesk-dashboard-pt.png", en: "servicedesk-dashboard-en.png" }, "Painel de chamados com filtros e atendimento fictício em múltiplos estados.", "Ticket queue with filters and realistic sample tickets across lifecycle states.", [1360, 906]),
    shot("servicedesk-assignment.png", "Administrador atribuindo um chamado a um técnico.", "Administrator assigning a ticket to a technician."),
    shot("servicedesk-closed.png", "Chamado encerrado com histórico de atendimento.", "Closed ticket with its activity history.")
  ],
  backend: {
    relations: [
      ["users", "tickets", "requester_id / assignee_id"],
      ["categories", "tickets", "category_id"],
      ["tickets", "comments", "ticket_id"],
      ["tickets", "ticket_events", "ticket_id"]
    ],
    routes: [
      ["GET /api/v1/auth/csrf", { pt: "Entrega o token CSRF associado à sessão.", en: "Returns the CSRF token associated with the session." }],
      ["GET /api/v1/tickets/summary", { pt: "Agrega contagens por status no escopo do perfil em uma consulta SQL GROUP BY.", en: "Aggregates role-scoped status counts in a single SQL GROUP BY query." }],
      ["GET / POST /api/v1/tickets", { pt: "Lista chamados autorizados ou abre um chamado.", en: "Lists visible tickets or opens a new ticket." }],
      ["/api/v1/tickets/{id}/assignments", { pt: "Atribui o chamado mediante autorização.", en: "Assigns the ticket subject to authorization." }],
      ["/api/v1/tickets/{id}/transitions", { pt: "Resolve ou encerra o chamado.", en: "Resolves or closes the ticket." }],
      ["/api/v1/tickets/{id}/comments · /history", { pt: "Comentários e histórico paginado.", en: "Comments and paginated history." }]
    ]
  },
  references: [
    [pinned + java + "config/SecurityConfig.java", "Sessões, papéis e CSRF", "Sessions, roles, and CSRF"],
    [pinned + java + "ticket/Ticket.java", "Entidade e versionamento otimista", "Ticket entity and optimistic versioning"],
    [pinned + java + "ticket/TicketService.java", "Serviço transacional e resumo GROUP BY", "Transactional service and GROUP BY summary"],
    [pinned + java + "demo/Workspaces.java", "Espaços isolados, RWLock e expiração", "Isolated workspaces, RWLock, and expiration"],
    [pinned + tests + "TicketSummaryIT.java", "Teste de integração do resumo (1 SQL)", "Summary integration test (1 SQL)"],
    [pinned + tests + "ticket/TicketServiceTest.java", "Testes unitários Mockito do domínio", "Mockito unit tests for ticket service"],
    [pinned + tests + "demo/WorkspaceFilterConcurrencyTest.java", "Prova de concorrência leitura/escrita", "Read/write concurrency proof"],
    [pinned + tests + "TicketAssignmentIT.java", "Teste de concorrência na atribuição", "Assignment concurrency test"],
    [pinned + tests + "TicketOpeningIT.java", "Teste de rollback", "Rollback test"],
    [pinned + "frontend/e2e/workspace.spec.ts", "Teste dos três papéis e do isolamento", "Three-role workflow and isolation test"],
    [pinned + migrations + "V1__identity_and_categories.sql", "V1 · Usuários e categorias", "V1 · Users and categories"],
    [pinned + migrations + "V2__tickets_and_history.sql", "V2 · Chamados e histórico", "V2 · Tickets and history"],
    [pinned + migrations + "V3__comments.sql", "V3 · Comentários e integridade", "V3 · Comments and integrity"],
    [pinned + "docs/Modelo-Relacional.md", "Diagrama ER completo", "Complete ER diagram"],
    [pinned + "docs/openapi.json", "Contrato OpenAPI", "OpenAPI contract"],
    [pinned + "compose.yaml", "Docker Compose", "Docker Compose"],
    [pinned + ".github/workflows/ci.yml", "Workflow de CI", "CI workflow"]
  ],
  evidence: {
    url: repo + "/actions/runs/52428470757",
    pt: "Execução da CI na main (v0.1.1)", en: "CI run on main (v0.1.1)"
  },
  pt: {
    category: "Projeto pessoal · Backend Java",
    intro: "Sistema de chamados com API REST em Java/Spring Boot e PostgreSQL, histórico auditável e demonstração sem cadastro para três perfis.",
    differential: "Transações atômicas, locking otimista (@Version), controle de concorrência, autenticação/autorização por papel e isolamento por schema PostgreSQL.",
    note: "Sem cadastro · hospedagem gratuita (o 1º acesso após repouso leva ~15–20 s).",
    alt: "Lista de chamados do ServiceDesk com filtros por estado, prioridade e categoria e seis chamados fictícios em diferentes fases.",
    problem: "Equipes de suporte precisam acompanhar quem abriu, assumiu, comentou e encerrou cada chamado sem perda de consistência sob acesso simultâneo. O ServiceDesk modela esse ciclo em quatro estados (aberto, em andamento, resolvido e encerrado) com histórico imutável.",
    features: [
      "Autenticação por sessão HttpOnly/SameSite=Lax/Secure, proteção CSRF com rotação de sessão e erros padronizados em Problem Details.",
      "Autorização por papel e recurso: Solicitante (abre, acompanha e encerra), Técnico (assume fila, comenta e resolve) e Administrador (pesquisa técnicos e atribui).",
      "Transações atômicas com rollback em falha de auditoria, locking otimista (@Version → HTTP 409 em conflito) e controle de concorrência leitura/escrita.",
      "Demonstração pública sem cadastro com schemas PostgreSQL isolados por visitante, cotas, expiração automática e resumo otimizado em 1 consulta SQL."
    ],
    flow: ["React e TypeScript", "Spring Security e API REST", "Serviços e JPA/Hibernate", "PostgreSQL e Flyway"],
    dataModel: "Os vínculos usam chaves estrangeiras. O responsável pode ser nulo enquanto o chamado está aberto. Uma chave estrangeira composta vincula um evento de comentário ao comentário do próprio chamado.",
    decision: "React e API compartilham a origem HTTPS. O Spring Security usa sessões, papéis e validação CSRF para escritas, e a API aplica visibilidade por chamado. O Hibernate usa @Version para detectar atualizações concorrentes e a API responde 409 em caso de conflito. Falhas na gravação do evento causam rollback da alteração relacionada. Na v0.1.1, o resumo do painel passou a usar uma única consulta SQL GROUP BY (/api/v1/tickets/summary) e os workspaces isolados adotaram ReentrantReadWriteLock para leituras GET/HEAD paralelas mantendo exclusividade em escritas, CSRF, reset e limpeza. O Docker Compose reproduz o ambiente local e a CI usa Testcontainers com PostgreSQL real.",
    credit: "Desenvolvi este projeto pessoal definindo arquitetura, regras de negócio, fluxos por papéis, critérios de aceitação, escolhas de hospedagem no Railway/Neon e aprovação das releases.",
    aiSupport: "A implementação, os testes e a documentação contaram com assistência de IA (Codex), registrada de forma transparente no diário de desenvolvimento.",
    aiVerification: "As evidências vinculadas incluem a CI da release v0.1.1 na main, testes unitários e de integração, suíte cross-browser e medições na implantação real.",
    result: "Release v0.1.1 na CI Linux (#52428470757): 153 testes aprovados (28 unitários Java incluindo Mockito e provas de concorrência, 84 de integração PostgreSQL 17.12, 14 Vitest e 27 Playwright), zero falhas ou skips; benchmark 1 CPU / 500 MB com startup em 14 s, pico de 255,0 MiB, 5 conexões e 20 workspaces simultâneos. Produção Railway Free + Neon Free (29/12/2026): despertar natural após 17h de repouso em 20,53 s (Spring Boot em 16,39 s, HTTP 200 sem 502), Visão geral reduzida de 4 para 1 chamada de chamados (mediana 1.404 → 1.236,8 ms), P95 de detalhe de 2.144,1 para 1.608,6 ms, Lighthouse 100/100/96/100 (mobile e desktop, SEO 90 → 100), 357–397 MB de memória no contêiner e isolamento 404 validado entre dois visitantes.",
    videoDescription: "Gravação da aplicação pública: abertura, atribuição, comentário, resolução e encerramento de um chamado. Sem áudio."
  },
  en: {
    category: "Personal project · Java backend",
    intro: "Ticketing system with a Java/Spring Boot REST API and PostgreSQL, auditable history, and a no-sign-up demo for all three roles.",
    differential: "Atomic transactions, @Version optimistic locking, concurrency control, role-based access control, and per-visitor PostgreSQL schema isolation.",
    note: "No sign-up · free hosting (first visit after sleep takes ~15–20 s).",
    alt: "ServiceDesk ticket queue showing status, priority, and category filters with six sample tickets across lifecycle states.",
    problem: "Support teams need to track who opened, claimed, commented on, and closed each ticket without losing consistency under concurrent access. ServiceDesk models this lifecycle across four states (open, in progress, resolved, closed) with an immutable event history.",
    features: [
      "HttpOnly/SameSite=Lax/Secure sessions, CSRF protection with session rotation, and standardized Problem Details error responses.",
      "Role- and resource-scoped authorization: Requester (open, track, close), Technician (claim queue, comment, resolve), and Administrator (search technicians and assign).",
      "Atomic transactions with rollback on audit failure, @Version optimistic locking (HTTP 409 on conflict), and read/write concurrency control.",
      "No-sign-up public demo backed by isolated PostgreSQL schemas per visitor, usage quotas, automatic expiration, and single-query summary counts."
    ],
    flow: ["React and TypeScript", "Spring Security and REST API", "Services and JPA/Hibernate", "PostgreSQL and Flyway"],
    dataModel: "Foreign keys enforce relationships. The assignee can be null while a ticket is open. A composite foreign key ensures a comment event references a comment on the same ticket.",
    decision: "React and the API share one HTTPS origin. Spring Security enforces sessions, roles, and CSRF checks on writes, while the API enforces per-ticket visibility. Hibernate uses @Version to detect concurrent updates and the API returns 409 on conflict. If recording an audit event fails, the entire ticket transaction rolls back. In v0.1.1, the dashboard summary moved to a single SQL GROUP BY endpoint (/api/v1/tickets/summary) and isolated demo workspaces adopted ReentrantReadWriteLock for parallel read-only GET/HEAD requests while keeping writes, CSRF, reset, and cleanup exclusive. Docker Compose reproduces the local environment, and CI runs Testcontainers with a real PostgreSQL instance.",
    credit: "I developed this personal project, defining its architecture, domain rules, role workflows, acceptance criteria, Railway/Neon hosting choices, and release approvals.",
    aiSupport: "Implementation, tests, and documentation were developed with AI assistance (Codex), recorded transparently in the development journal.",
    aiVerification: "The linked evidence includes the v0.1.1 main CI run, unit and integration tests, cross-browser checks, and measurements from the live deployment.",
    result: "Release v0.1.1 on Linux CI (#52428470757): 153 passing tests (28 Java unit tests including Mockito and concurrency proofs, 84 PostgreSQL 17.12 integration tests, 14 Vitest tests, and 27 Playwright tests) with zero failures or skips; 1 CPU / 500 MB benchmark started in 14 s with 255.0 MiB peak memory, 5 connections, and 20 concurrent workspaces. Live Railway Free + Neon Free deployment (Dec 29, 2026): natural wake-up after 17 h sleep in 20.53 s (Spring Boot 16.39 s, HTTP 200 with no 502), Overview reduced from 4 to 1 ticket call (median 1,404 → 1,236.8 ms), Detail P95 2,144.1 → 1,608.6 ms, Lighthouse 100/100/96/100 (mobile and desktop, SEO 90 → 100), 357–397 MB observed container memory, and cross-visitor 404 isolation verified across two independent visitors.",
    videoDescription: "Recording of the public app: ticket creation, assignment, comment, resolution, and closure. No audio."
  }
};
