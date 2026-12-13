import { createHash } from "node:crypto";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { join, parse } from "node:path";
import { projects } from "./projects.mjs";
import { copy, site } from "./copy.mjs";
import { shell, landing, caseStudy, notFound, home, caseUrl, titleFor } from "./views.mjs";

const output = "dist";

async function render(route, html) {
  const filename = route.endsWith("/") ? join(output, route.slice(1), "index.html") : join(output, route.slice(1));
  const dir = filename.slice(0, Math.max(filename.lastIndexOf("/"), filename.lastIndexOf("\\")));
  await mkdir(dir, { recursive: true });
  await writeFile(filename, html);
}

await mkdir(output, { recursive: true });
await cp("public", output, { recursive: true });

async function versionAsset(filename) {
  const content = await readFile(join("public", filename));
  const revision = createHash("sha256").update(content).digest("hex").slice(0, 12);
  const { name, ext } = parse(filename);
  const versioned = `${name}.${revision}${ext}`;
  await writeFile(join(output, versioned), content);
  return "/" + versioned;
}

const [stylesheet, themeScript, siteScript] = await Promise.all(["style.css", "theme.js", "site.js"].map(versionAsset));
const assets = { stylesheet, themeScript, siteScript };

const routes = [];
for (const lang of site.languages) {
  const t = copy[lang];
  const other = lang === "pt" ? "en" : "pt";
  const route = home(lang);
  routes.push(route);

  const page = landing(lang);
  await render(route, shell({ lang, route, alternate: home(other), title: t.title, description: t.description, content: page.html, jsonLd: page.jsonLd, spy: true, assets }));

  for (const project of projects) {
    const path = caseUrl(project, lang);
    routes.push(path);
    await render(path, shell({
      lang, route: path, alternate: caseUrl(project, other), title: titleFor(project, lang) + " — David Lopes",
      description: project[lang].intro, content: caseStudy(project, lang), assets
    }));
  }

  const missing = home(lang) + "404.html";
  await render(missing, shell({
    lang, route: missing, alternate: home(other) + "404.html", title: t.missing + " — David Lopes",
    description: t.missingText, unavailable: true, content: notFound(lang), assets
  }));
}

await writeFile(join(output, ".nojekyll"), "");
await writeFile(join(output, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: " + site.origin + "/sitemap.xml\n");
await writeFile(join(output, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  routes.map((route) => "<url><loc>" + site.origin + route + "</loc></url>").join("") + "</urlset>\n");
console.log(`Built ${routes.length} localized routes and two 404 pages.`);
