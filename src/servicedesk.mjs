const repo = "https://github.com/Davidlopes99/ServiceDesk-API";
const release = repo + "/releases/tag/v0.1.0";
const pinned = repo + "/blob/f6ce01a981f738257924dff090e5ec335e601884/";
const java = "src/main/java/br/com/davidlopes/servicedesk/";
const tests = "src/test/java/br/com/davidlopes/servicedesk/";
const migrations = "src/main/resources/db/migration/";
const shot = (image, pt, en) => ({ image, size: [1280, 800], pt: { alt: pt, caption: pt }, en: { alt: en, caption: en } });

export const serviceDesk = {
  id: "servicedesk", name: "ServiceDesk", repo, release,
  demo: "https://servicedesk-api-servicedesk-demo.up.railway.app/",
  image: "servicedesk-dashboard.png", imageSize: [1280, 800], thumb: "servicedesk-dashboard.png",
  video: "/videos/servicedesk-demo.webm",
  tags: ["Java 21", "Spring Boot", "PostgreSQL", "React", "TypeScript"],
  captures: [
    shot("servicedesk-dashboard.png", "Painel de chamados da demonstração pública.", "Ticket dashboard in the public demo."),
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
      ["GET / POST /api/v1/tickets", { pt: "Lista chamados autorizados ou abre um chamado.", en: "Lists visible tickets or opens a new ticket." }],
      ["/api/v1/tickets/{id}/assignments", { pt: "Atribui o chamado mediante autorização.", en: "Assigns the ticket subject to authorization." }],
      ["/api/v1/tickets/{id}/transitions", { pt: "Resolve ou encerra o chamado.", en: "Resolves or closes the ticket." }],
      ["/api/v1/tickets/{id}/comments · /history", { pt: "Comentários e histórico paginado.", en: "Comments and paginated history." }]
    ]
  },
  references: [
    [pinned + java + "config/SecurityConfig.java", "Sessões, papéis e CSRF", "Sessions, roles, and CSRF"],
    [pinned + java + "ticket/Ticket.java", "Entidade e versionamento otimista", "Ticket entity and optimistic versioning"],
    [pinned + java + "ticket/TicketService.java", "Serviço transacional de chamados", "Transactional ticket service"],
    [pinned + java + "demo/Workspaces.java", "Espaços isolados e expiração", "Isolated workspaces and expiration"],
    [pinned + tests + "TicketAssignmentIT.java", "Teste de concorrência", "Concurrency test"],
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
    url: repo + "/actions/runs/51476861682",
    pt: "Execução da CI na main", en: "CI run on main"
  },
  pt: {
    category: "Projeto pessoal · Backend Java",
    intro: "Sistema de chamados com API REST, histórico de atendimento e demonstração sem cadastro para os três perfis.",
    differential: "A atualização do chamado e seu evento de histórico compartilham a transação. A versão otimista detecta escritas concorrentes.",
    note: "Sem cadastro. Na hospedagem gratuita, a primeira visita pode levar alguns segundos. O vídeo abaixo fica disponível separadamente.",
    alt: "Painel do ServiceDesk com indicadores e uma lista de chamados fictícios.",
    problem: "Equipes de suporte precisam acompanhar quem solicitou, assumiu e concluiu cada chamado. O ServiceDesk organiza esse fluxo em quatro estados: aberto, em andamento, resolvido e encerrado.",
    flow: ["React e TypeScript", "Spring Security e API REST", "Serviços e JPA/Hibernate", "PostgreSQL e Flyway"],
    dataModel: "Os vínculos usam chaves estrangeiras. O responsável pode ser nulo enquanto o chamado está aberto. Uma chave estrangeira composta vincula um evento de comentário ao comentário do próprio chamado.",
    decision: "React e API compartilham a origem HTTPS. O Spring Security usa sessões, papéis e validação CSRF para escritas, e a API aplica visibilidade por chamado. O Hibernate usa @Version para detectar atualizações concorrentes e a API responde 409 em caso de conflito. Falhas na gravação do evento causam rollback da alteração relacionada. Na demonstração, o servidor associa a sessão a um esquema PostgreSQL temporário e aplica cotas, expiração e verificação de acesso entre visitantes. O Docker Compose reproduz o ambiente local e a CI usa Testcontainers com PostgreSQL real.",
    credit: "Defini o problema, os papéis, o escopo e os critérios de aceitação do projeto pessoal. Escolhi hospedar a demonstração no Railway com Neon e aprovei a publicação da release.",
    aiSupport: "A implementação, os testes e a documentação tiveram assistência extensa do Codex, registrada no diário de desenvolvimento.",
    aiVerification: "As evidências vinculadas incluem a CI da release, testes no navegador e as medições na implantação real.",
    result: "Validação da release: 139 testes aprovados, sendo 19 unitários Java, 82 de integração Java, 11 Vitest e 27 Playwright. Benchmark em CI Linux da candidata: inicialização de 14–15 s, 253–255 MiB de pico de memória do contêiner e teste com até 20 espaços simultâneos. Railway: inicialização do Spring Boot em 11,95 s e primeiro HTTP 200 após repouso em 21,79 s, sem 502 nessa amostra. Duas consultas de saúde com o serviço ativo levaram 273 e 275 ms, com aproximadamente 300–370 MB observados no contêiner. O fluxo público verificou dois visitantes independentes.",
    videoDescription: "Gravação da aplicação pública: abertura, atribuição, comentário, resolução e encerramento de um chamado. Sem áudio."
  },
  en: {
    category: "Personal project · Java backend",
    intro: "A ticketing system with a REST API, an activity history, and a no-sign-up demo for all three roles.",
    differential: "Ticket updates and their history events share a transaction. Optimistic versioning detects concurrent writes.",
    note: "No sign-up required. The first visit on free hosting can take several seconds. The video below is hosted separately.",
    alt: "ServiceDesk dashboard with summary counts and a list of sample tickets.",
    problem: "Support teams need to track who requested, took ownership of, and closed each ticket. ServiceDesk models this workflow with four states: open, in progress, resolved, and closed.",
    flow: ["React and TypeScript", "Spring Security and REST API", "Services and JPA/Hibernate", "PostgreSQL and Flyway"],
    dataModel: "Foreign keys enforce relationships. The assignee can be null while a ticket is open. A composite foreign key ensures a comment event references a comment on the same ticket.",
    decision: "React and the API share one HTTPS origin. Spring Security uses sessions, roles, and CSRF checks for writes, and the API scopes visibility per ticket. Hibernate uses @Version to detect concurrent updates and the API returns 409 on conflict. A failed event write rolls back the related change. In the demo, the server binds each session to a temporary PostgreSQL schema and enforces quotas, expiration, and cross-visitor access checks. Docker Compose reproduces the local environment, and CI runs Testcontainers with a real PostgreSQL instance.",
    credit: "I defined the problem, roles, scope, and acceptance criteria for this personal project. I selected Railway and Neon for the demo and approved the release.",
    aiSupport: "Implementation, tests, and documentation received extensive Codex assistance, recorded in the development journal.",
    aiVerification: "The linked evidence includes the release CI, browser tests, and measurements from the live deployment.",
    result: "Release verification: 139 passing tests, including 19 Java unit tests, 82 Java integration tests, 11 Vitest tests, and 27 Playwright tests. Linux CI benchmark on the release candidate: 14–15 s startup, 253–255 MiB peak container memory, and up to 20 concurrent demo workspaces tested. Railway: Spring Boot started in 11.95 s, and the first HTTP 200 after sleep took 21.79 s with no 502 in that sample. Two warm health requests took 273 and 275 ms, with roughly 300–370 MB of observed container memory. The public workflow verified two independent visitors.",
    videoDescription: "Recording of the public app: ticket creation, assignment, comment, resolution, and closure. No audio."
  }
};
