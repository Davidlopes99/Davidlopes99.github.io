// Skill categories. `proof` lists registry ids of projects whose own case study
// shows the technology in use. Only public, non-hidden projects are referenced
// (the home page never links to Sessão Aberta). Strings differing by language
// are given as { pt, en }.
export const skillGroups = [
  {
    id: "backend", name: { pt: "Backend", en: "Backend" },
    tech: ["Java", "Spring Boot", "Python", { pt: "APIs REST", en: "REST APIs" }],
    proof: ["mediavault", "netaudit", "modelador-geometrico"]
  },
  {
    id: "frontend", name: { pt: "Frontend", en: "Frontend" },
    tech: ["React", "JavaScript", "TypeScript", "HTML", "CSS"],
    proof: ["mediavault", "netaudit"]
  },
  {
    id: "database", name: { pt: "Banco de dados", en: "Databases" },
    tech: ["MySQL", "PostgreSQL", "TiDB", "SQL"],
    proof: ["mediavault", "banco-de-dados-ii"]
  },
  {
    id: "infra", name: { pt: "Infraestrutura", en: "Infrastructure" },
    tech: ["Docker", "Git", "GitHub Actions", "CI/CD"],
    proof: ["mediavault", "programacao-paralela", "banco-de-dados-ii"]
  },
  {
    id: "systems", name: { pt: "Sistemas", en: "Systems" },
    tech: ["C", "OpenMP", "MPI"],
    proof: ["programacao-paralela"]
  },
  {
    id: "research", name: { pt: "Pesquisa e computação gráfica", en: "Research and graphics" },
    tech: ["Godot", "GDScript", "OpenGL", { pt: "Proveniência", en: "Provenance" }, { pt: "Grafos", en: "Graphs" }],
    proof: ["pingodot", "modelador-geometrico"]
  }
];
