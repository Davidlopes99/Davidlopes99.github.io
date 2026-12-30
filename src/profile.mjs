// Skill categories aligned with the public résumé and GitHub profile.
// `proof` lists registry ids of projects whose own case study shows the technology in use.
export const skillGroups = [
  {
    id: "backend",
    name: { pt: "Backend & APIs", en: "Backend & APIs" },
    tech: ["Java 21", "Spring Boot", "Spring Security", "JPA / Hibernate", { pt: "APIs REST", en: "REST APIs" }, "Maven", "OpenAPI"],
    proof: ["servicedesk", "mediavault"]
  },
  {
    id: "database",
    name: { pt: "Banco de dados & Qualidade", en: "Databases & Quality" },
    tech: ["PostgreSQL", "SQL / PL/pgSQL", "MySQL / TiDB", "Flyway", "JUnit", "Testcontainers", "Playwright"],
    proof: ["servicedesk", "mediavault", "banco-de-dados-ii"]
  },
  {
    id: "frontend-devops",
    name: { pt: "Frontend & Engenharia", en: "Frontend & DevOps" },
    tech: ["React", "TypeScript", "Docker", "Docker Compose", "Git", "GitHub Actions", "CI/CD"],
    proof: ["servicedesk", "mediavault", "pingodot"]
  },
  {
    id: "research-systems",
    name: { pt: "Pesquisa & Sistemas", en: "Research & Systems" },
    tech: ["Godot 4", "GDScript", { pt: "Proveniência / Grafos", en: "Provenance / Graphs" }, "Python", "C", "OpenMP / MPI"],
    proof: ["pingodot", "programacao-paralela", "modelador-geometrico", "netaudit"]
  }
];
