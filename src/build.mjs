import { cp, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { projects, github, institutional, merged, paper } from "./projects.mjs";

const origin = "https://davidlopes99.github.io";
const output = "dist";
const linkedin = "https://www.linkedin.com/in/david-lopes-de-santana-vazquez-669a5b2ab/";
const languages = ["pt", "en"];
const copy = {
  pt: {
    html: "pt-BR", locale: "pt_BR", other: "English", nav: ["Projetos", "Pesquisa", "Sobre", "Contato"],
    skip: "Ir para o conteúdo", role: "Desenvolvedor de software",
    intro: "Sou recém-formado em Ciência da Computação pela UFF. Busco oportunidades júnior em desenvolvimento de software, com foco em backend e full-stack.",
    explore: "Explorar projetos", screenshot: "Grafo nativo do PinGODOT Manager gerado durante uma partida do Coin Rush.",
    caption: "Coin Rush · sessão real no PinGODOT Manager", title: "David Lopes — Portfólio de software",
    description: "Portfólio de David Lopes, desenvolvedor de software recém-formado em Ciência da Computação pela UFF. Projetos e pesquisa em proveniência de jogos.",
    work: "Projetos selecionados", research: "Pesquisa na UFF", about: "Sobre mim", skills: "Competências em prática",
    details: "Estudo de caso", source: "Código-fonte", demo: "Abrir demonstração", interactive: "Demo interativa",
    adaptation: "Adaptação Web em JavaScript",
    university: "Durante minha iniciação científica na Universidade Federal Fluminense (UFF), investiguei como a proveniência ajuda a explicar o que aconteceu durante uma sessão de jogo.",
    researchText: "Com o Prof. Troy Costa Kohwalter, iniciei a implementação para Godot do projeto Provenance in Games. Minha contribuição incorporada inclui o núcleo de proveniência, o addon de editor e a integração do exemplo. Uma captura verificada do exemplo gerou um grafo de 21 vértices e 20 relações.",
    institution: "Projeto institucional", merged: "Pull request incorporado", paper: "Artigo fundador do projeto PinG",
    aboutText: "Meus projetos vão de uma ferramenta para inspecionar eventos em jogos a exercícios de concorrência em C, regras transacionais no PostgreSQL e interfaces Web. Tenho interesse em APIs, consistência de dados e ferramentas que ajudem a explicar o comportamento de um sistema.",
    contact: "Contato profissional", contactText: "Entre em contato pelo LinkedIn ou explore minhas contribuições e demonstrações no GitHub.",
    theme: "Tema", modes: ["Sistema", "Claro", "Escuro"], back: "Todos os projetos", home: "Voltar ao início",
    caseLabels: ["Contexto", "Arquitetura e decisões", "Contribuições e créditos", "Resultados e limites"],
    benchmark: "Tempos medianos · 2.000 elementos", benchNote: "Odd-even · 7 medições por configuração", one: "1 thread", two: "2 threads",
    schema: "Relacionamentos de fatura", schemaNote: "Chinook · PostgreSQL 16",
    missing: "Página não encontrada", missingText: "A página pode ter mudado de endereço. Você pode voltar ao início ou abrir a versão em inglês."
  },
  en: {
    html: "en", locale: "en_US", other: "Português", nav: ["Projects", "Research", "About", "Contact"],
    skip: "Skip to content", role: "Software developer",
    intro: "I’m a recent Computer Science graduate from UFF. I’m looking for junior software development roles, with a focus on backend and full-stack development.",
    explore: "Explore projects", screenshot: "Native provenance graph from a Coin Rush session in PinGODOT Manager.",
    caption: "Coin Rush · live session in PinGODOT Manager", title: "David Lopes — Software Portfolio",
    description: "Portfolio of David Lopes, a software developer and recent Computer Science graduate from UFF. Software projects and research on game provenance.",
    work: "Selected projects", research: "Research at UFF", about: "About me", skills: "Technical skills in practice",
    details: "Case study", source: "Source code", demo: "Open demo", interactive: "Interactive demo",
    adaptation: "JavaScript Web adaptation",
    university: "During my undergraduate research at Universidade Federal Fluminense (UFF), I investigated how provenance helps explain what happened during a gameplay session.",
    researchText: "I co-initiated the Godot implementation of Provenance in Games with Prof. Troy Costa Kohwalter. My merged contribution includes the provenance core, an editor addon, and integration with the sample project. A verified sample capture produced a graph with 21 vertices and 20 relationships.",
    institution: "Institutional project", merged: "Merged pull request", paper: "Foundational PinG paper",
    aboutText: "My projects range from a game-event inspection tool to C concurrency exercises, PostgreSQL transaction rules, and Web interfaces. I’m interested in APIs, data consistency, and tools that help explain how software behaves.",
    contact: "Professional contact", contactText: "Get in touch on LinkedIn or browse my public contributions and demos on GitHub.",
    theme: "Theme", modes: ["System", "Light", "Dark"], back: "All projects", home: "Back to home",
    caseLabels: ["Context", "Architecture and decisions", "Contributions and credits", "Results and limits"],
    benchmark: "Median times · 2,000 elements", benchNote: "Odd-even · 7 trials per configuration", one: "1 thread", two: "2 threads",
    schema: "Invoice relationships", schemaNote: "Chinook · PostgreSQL 16",
    missing: "Page not found", missingText: "The page may have moved. You can return home or open the Portuguese version."
  }
};

const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[c]);
const home = (lang) => lang === "en" ? "/en/" : "/";
const caseUrl = (project, lang) => home(lang) + (lang === "en" ? "projects/" : "projetos/") + project.id + "/";
const demoUrl = (project, lang) => lang === "pt" && project.demoPt ? project.demoPt : project.demo;
const titleFor = (project, lang) => typeof project.name === "string" ? project.name : project.name[lang];
const link = (label, href, classes = "", extra = "") =>
  `<a href="${escape(href)}"${classes ? ` class="${classes}"` : ""}${extra ? " " + extra : ""}>${escape(label)}</a>`;
const image = (name, alt, width, height, eager = false) =>
  `<img src="/images/${escape(name.includes(".") ? name : name + ".webp")}" alt="${escape(alt)}" width="${width}" height="${height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const tagList = (project) => `<ul class="tags">${project.tags.map((tag) => `<li>${escape(tag)}</li>`).join("")}</ul>`;
const sections = ["work", "research", "about", "contact"];

function header(lang, other) {
  const t = copy[lang];
  return `<a class="skip" href="#main">${t.skip}</a>
<header class="site-header"><div class="wrap header-row">
${link("DL", home(lang), "monogram", 'aria-label="David Lopes"')}
<nav aria-label="${lang === "pt" ? "Navegação principal" : "Main navigation"}">${t.nav.map((label, i) => link(label, home(lang) + "#" + sections[i])).join("")}</nav>
<div class="preferences">${link(t.other, other, "language", lang === "pt" ? 'lang="en" hreflang="en"' : 'lang="pt-BR" hreflang="pt-BR"')}
<label class="theme-control" for="theme"><span class="sr-only">${t.theme}</span><select id="theme">${t.modes.map((mode, i) => `<option value="${["system", "light", "dark"][i]}">${mode}</option>`).join("")}</select></label></div>
</div></header>`;
}

function shell({ lang, route, alternate, title, description, content, unavailable = false }) {
  const t = copy[lang];
  const pt = lang === "pt" ? route : alternate;
  const en = lang === "en" ? route : alternate;
  return `<!doctype html>
<html lang="${t.html}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(description)}">
${unavailable ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${origin + route}">
<link rel="alternate" hreflang="pt-BR" href="${origin + pt}"><link rel="alternate" hreflang="en" href="${origin + en}">
<link rel="alternate" hreflang="x-default" href="${origin + pt}">`}
<meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}"><meta property="og:locale" content="${t.locale}">
<meta property="og:url" content="${origin + route}"><meta property="og:image" content="${origin}/images/social.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${escape(t.screenshot)}">
<link rel="icon" href="/icon.png" type="image/png"><link rel="stylesheet" href="/style.css">
<script src="/theme.js" defer></script></head><body>
${header(lang, alternate)}
<main id="main" tabindex="-1">${content}</main>
<footer class="wrap site-footer"><p>David Lopes <span aria-hidden="true">/</span> UFF</p>${link("GitHub ↗", github)}</footer></body></html>`;
}

function illustration(project, lang, eager = false) {
  const t = copy[lang];
  if (project.image) {
    const [width, height] = project.imageSize ?? [1050, 650];
    return image(project.image, project[lang].alt, width, height, eager);
  }
  if (project.visual === "benchmark") {
    return `<div class="data-art" aria-label="${t.benchmark}"><p>${t.benchmark}</p>
      <dl><div><dt>${t.one}</dt><dd>${lang === "pt" ? "1,133" : "1.133"} <small>ms</small></dd></div>
      <div><dt>${t.two}</dt><dd>${lang === "pt" ? "2,276" : "2.276"} <small>ms</small></dd></div></dl><p class="data-note">${t.benchNote}</p></div>`;
  }
  return `<div class="data-art schema-art"><p>${t.schema}</p><ol><li>Customer</li><li>Invoice</li><li>Invoice line</li><li>Track</li></ol><p class="data-note">${t.schemaNote}</p></div>`;
}

function projectCard(project, lang) {
  const t = copy[lang];
  const name = titleFor(project, lang);
  return `<article class="project-card">
<div class="project-visual">${illustration(project, lang)}</div>
<div class="project-info"><div class="project-meta"><p>${escape(project[lang].category)}</p>${project.demo ? `<p class="demo-note">${t.interactive}</p>` : ""}</div>
<h3>${link(name, caseUrl(project, lang))}</h3><p>${escape(project[lang].intro)}</p>${project[lang].note ? `<p><small>${escape(project[lang].note)}</small></p>` : ""}${tagList(project)}
<div class="project-links">${link(t.details, caseUrl(project, lang), "", `aria-label="${escape(t.details + " · " + name)}"`)}
${project.demo ? link(t.demo + " ↗", demoUrl(project, lang), "", `aria-label="${escape(t.demo + " · " + name)}"`) : ""}
${project.repo ? link(t.source + " ↗", project.repo, "", `aria-label="${escape(t.source + " · " + name)}"`) : ""}</div></div></article>`;
}

function skillList(lang) {
  const groups = lang === "pt"
    ? [["Backend e dados", "SQL, PostgreSQL e PL/pgSQL", "banco-de-dados-ii"], ["Frontend e testes", "JavaScript, HTML, CSS e Playwright", "netaudit"], ["Sistemas", "Python, C, OpenMP e MPI", "programacao-paralela"], ["Ferramentas de pesquisa", "Godot, GDScript, JSON e grafos", "pingodot"]]
    : [["Backend and data", "SQL, PostgreSQL, and PL/pgSQL", "banco-de-dados-ii"], ["Frontend and testing", "JavaScript, HTML, CSS, and Playwright", "netaudit"], ["Systems", "Python, C, OpenMP, and MPI", "programacao-paralela"], ["Research tools", "Godot, GDScript, JSON, and graphs", "pingodot"]];
  return `<dl class="skills">${groups.map(([title, tech, id]) =>
    `<div><dt>${escape(title)}</dt><dd>${link(tech, caseUrl(projects.find(project => project.id === id), lang))}</dd></div>`).join("")}</dl>`;
}

function landing(lang) {
  const t = copy[lang];
  return `<section class="hero wrap" aria-labelledby="hero-title"><div class="hero-copy">
<p class="eyebrow"><span class="dot" aria-hidden="true"></span>${t.role}</p><h1 id="hero-title">David <br>Lopes<span>.</span></h1>
<p class="lead">${t.intro}</p><div class="actions">${link(t.explore + " ↓", "#work", "button primary")}${link("GitHub ↗", github, "button secondary")}${link("LinkedIn ↗", linkedin, "button secondary")}</div></div>
<figure class="hero-media"><div class="hero-visual">${image("coin-rush-graph.png", t.screenshot, 1086, 545, true)}</div>
<figcaption><span>${t.caption}</span>${link("↗", demoUrl(projects[0], lang), "figure-link", `aria-label="${t.demo} · PinGODOT"`)}</figcaption></figure></section>
<section class="wrap work" id="work" aria-labelledby="work-title"><h2 id="work-title">${t.work}</h2><div class="project-grid">${projects.filter((project) => project.featured !== false).map((project) => projectCard(project, lang)).join("")}</div></section>
<section class="wrap research" id="research" aria-labelledby="research-title"><div><p class="eyebrow">Universidade Federal Fluminense</p><h2 id="research-title">${t.research}</h2></div>
<div><p>${t.university}</p><p>${t.researchText}</p><ul class="text-links">
<li>${link(t.institution + " ↗", institutional)}</li><li>${link(t.merged + " ↗", merged)}</li><li>${link(t.paper + " ↗", paper)}</li></ul></div></section>
<section class="wrap about" id="about" aria-labelledby="about-title"><div><h2 id="about-title">${t.about}</h2><p>${t.aboutText}</p></div>
<div><h2 class="skills-heading">${t.skills}</h2>${skillList(lang)}</div></section>
<section class="wrap contact" id="contact" aria-labelledby="contact-title"><div><h2 id="contact-title">${t.contact}</h2><p>${t.contactText}</p></div><div class="contact-actions">${link("LinkedIn ↗", linkedin, "button primary")}${link("GitHub ↗", github, "button secondary")}</div></section>`;
}

function caseStudy(project, lang) {
  const t = copy[lang];
  const data = project[lang];
  const name = titleFor(project, lang);
  return `<article class="wrap case"><header class="case-head">${link("← " + t.back, home(lang) + "#work", "back")}
<p class="eyebrow">${escape(data.category)}</p><h1>${escape(name)}</h1><p class="lead">${escape(data.intro)}</p>
${tagList(project)}<div class="actions">${project.demo ? link(t.demo + " ↗", demoUrl(project, lang), "button primary") : ""}
${project.repo ? link(t.source + " ↗", project.repo, "button secondary") : ""}
${project.webAdaptation ? link(t.adaptation + " ↗", project.webAdaptation, "button secondary") : ""}</div></header>
${data.nativeDemo && project.demo ? `<section class="native-modeler" aria-labelledby="native-modeler-title">
<h2 id="native-modeler-title">${escape(data.nativeDemo.title)}</h2>
<p>${escape(data.nativeDemo.note)}</p>
<iframe src="${escape(demoUrl(project, lang))}" title="${escape(data.nativeDemo.title)}" loading="lazy" allow="fullscreen" allowfullscreen sandbox="allow-scripts allow-same-origin allow-downloads"></iframe>
</section>` : ""}
${data.captureCaption
    ? `<figure class="case-media academic-capture">${illustration(project, lang, true)}<figcaption>${escape(data.captureCaption)}</figcaption></figure>`
    : `<div class="case-media">${illustration(project, lang, true)}</div>`}
<div class="case-body">
<section><h2>${t.caseLabels[0]}</h2><p>${escape(data.problem)}</p></section>
<section><h2>${t.caseLabels[1]}</h2><ol class="flow">${data.flow.map((label) => `<li>${escape(label)}</li>`).join("")}</ol><p>${escape(data.decision)}</p></section>
<section><h2>${t.caseLabels[2]}</h2><p>${escape(data.credit)}</p></section>
<section><h2>${t.caseLabels[3]}</h2><p>${escape(data.result)}</p>${project.evidence ? `<p>${link(project.evidence[lang] + " ↗", project.evidence.url)}</p>` : ""}</section>
</div></article>`;
}

async function render(route, html) {
  const filename = route.endsWith("/") ? join(output, route.slice(1), "index.html") : join(output, route.slice(1));
  const dir = filename.slice(0, Math.max(filename.lastIndexOf("/"), filename.lastIndexOf("\\")));
  await mkdir(dir, { recursive: true });
  await writeFile(filename, html);
}
await mkdir(output, { recursive: true });
await cp("public", output, { recursive: true });
const routes = [];
for (const lang of languages) {
  const t = copy[lang];
  const other = lang === "pt" ? "en" : "pt";
  const route = home(lang);
  routes.push(route);
  await render(route, shell({ lang, route, alternate: home(other), title: t.title, description: t.description, content: landing(lang) }));
  for (const project of projects) {
    const path = caseUrl(project, lang);
    routes.push(path);
    await render(path, shell({ lang, route: path, alternate: caseUrl(project, other),
      title: titleFor(project, lang) + " — David Lopes", description: project[lang].intro, content: caseStudy(project, lang) }));
  }
  const notFound = home(lang) + "404.html";
  await render(notFound, shell({lang, route: notFound, alternate: home(other) + "404.html", title: t.missing + " — David Lopes",
    description: t.missingText, unavailable: true, content: `<section class="wrap missing"><p class="eyebrow">404</p><h1>${t.missing}</h1><p>${t.missingText}</p><div class="actions">${link(t.home, home(lang), "button primary")}</div></section>` }));
}
await writeFile(join(output, ".nojekyll"), "");
await writeFile(join(output, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n");
await writeFile(join(output, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  routes.map((route) => "<url><loc>" + origin + route + "</loc></url>").join("") + "</urlset>\n");
console.log(`Built ${routes.length} localized routes and two 404 pages.`);
