// Skill categories aligned with the public résumé and GitHub profile.
// `proof` lists only registry ids of projects that genuinely demonstrate the listed technologies.
export const skillGroups = [
  {
    id: "backend",
    name: { pt: "Backend e APIs", en: "Backend & APIs" },
    tech: ["Java 21", "Spring Boot", "Spring Security", "JPA / Hibernate", { pt: "APIs REST", en: "REST APIs" }, "OpenAPI", "Maven"],
    proof: ["servicedesk", "mediavault"]
  },
  {
    id: "database",
    name: { pt: "Bancos de dados e persistência", en: "Databases & Persistence" },
    tech: ["PostgreSQL", "SQL / PL/pgSQL", "MySQL / TiDB", "Flyway", { pt: "Modelagem relacional", en: "Relational Modeling" }, { pt: "Transações", en: "Transactions" }],
    proof: ["servicedesk", "mediavault", "banco-de-dados-ii"]
  },
  {
    id: "frontend",
    name: { pt: "Frontend", en: "Frontend" },
    tech: ["React", "TypeScript", "JavaScript", "HTML", "CSS"],
    proof: ["servicedesk", "mediavault", "netaudit"]
  },
  {
    id: "testing-infra",
    name: { pt: "Testes, infraestrutura e engenharia de software", en: "Testing, Infrastructure & Software Engineering" },
    tech: ["JUnit", "Testcontainers", "Playwright", "Docker", "Docker Compose", "Git", "GitHub Actions", "CI/CD"],
    proof: ["servicedesk", "mediavault", "pingodot", "banco-de-dados-ii", "programacao-paralela"]
  }
];
