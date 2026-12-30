// Skill categories aligned with the public résumé and GitHub profile.
// Each proof entry links a project with the exact subset of technologies it genuinely demonstrates.
export const skillGroups = [
  {
    id: "backend",
    name: { pt: "Backend e APIs", en: "Backend & APIs" },
    tech: ["Java 21", "Spring Boot", "Spring Security", "JPA / Hibernate", { pt: "APIs REST", en: "REST APIs" }, "OpenAPI", "Maven"],
    proof: [
      { id: "servicedesk", scope: { pt: "Java 21, Spring Boot, Security, JPA, REST, OpenAPI, Maven", en: "Java 21, Spring Boot, Security, JPA, REST, OpenAPI, Maven" } },
      { id: "mediavault", scope: { pt: "Java 21, Spring Boot, Security, JPA, REST, Maven", en: "Java 21, Spring Boot, Security, JPA, REST, Maven" } }
    ]
  },
  {
    id: "database",
    name: { pt: "Bancos de dados e persistência", en: "Databases & Persistence" },
    tech: ["PostgreSQL", "SQL / PL/pgSQL", "MySQL / TiDB", "Flyway", { pt: "Modelagem relacional", en: "Relational Modeling" }, { pt: "Transações", en: "Transactions" }],
    proof: [
      { id: "servicedesk", scope: { pt: "PostgreSQL, Flyway, modelagem relacional, transações", en: "PostgreSQL, Flyway, relational modeling, transactions" } },
      { id: "mediavault", scope: { pt: "MySQL / TiDB Cloud, modelagem JPA, transações", en: "MySQL / TiDB Cloud, JPA modeling, transactions" } },
      { id: "banco-de-dados-ii", scope: { pt: "PostgreSQL, SQL / PL/pgSQL, índices, DDL, rollback", en: "PostgreSQL, SQL / PL/pgSQL, indexes, DDL, rollback" } }
    ]
  },
  {
    id: "frontend",
    name: { pt: "Frontend", en: "Frontend" },
    tech: ["React", "TypeScript", "JavaScript", "HTML", "CSS"],
    proof: [
      { id: "servicedesk", scope: { pt: "React, TypeScript, HTML, CSS", en: "React, TypeScript, HTML, CSS" } },
      { id: "mediavault", scope: { pt: "React, TypeScript, JavaScript, HTML, CSS", en: "React, TypeScript, JavaScript, HTML, CSS" } }
    ]
  },
  {
    id: "testing-infra",
    name: { pt: "Testes, infraestrutura e engenharia de software", en: "Testing, Infrastructure & Software Engineering" },
    tech: ["JUnit", "Testcontainers", "Playwright", "Docker", "Docker Compose", "Git", "GitHub Actions", "CI/CD"],
    proof: [
      { id: "servicedesk", scope: { pt: "JUnit, Testcontainers, Playwright, Docker Compose, GitHub Actions", en: "JUnit, Testcontainers, Playwright, Docker Compose, GitHub Actions" } },
      { id: "mediavault", scope: { pt: "JUnit, Playwright, Docker Compose, GitHub Actions", en: "JUnit, Playwright, Docker Compose, GitHub Actions" } },
      { id: "pingodot", scope: { pt: "Playwright, Git/PR (UFF), GitHub Actions", en: "Playwright, Git/PR (UFF), GitHub Actions" } },
      { id: "banco-de-dados-ii", scope: { pt: "Git, testes SQL em PostgreSQL 16 na CI", en: "Git, automated PostgreSQL 16 SQL checks in CI" } },
      { id: "programacao-paralela", scope: { pt: "Git, 19 modos MPI validados na CI", en: "Git, 19 MPI modes verified in CI" } }
    ]
  }
];
