import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, sep, extname } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve("dist");
const mime = new Map([
  [".html", "text/html; charset=utf-8"], [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"], [".png", "image/png"], [".webp", "image/webp"],
  [".jpg", "image/jpeg"], [".xml", "application/xml"], [".txt", "text/plain; charset=utf-8"]
]);

export function serve(port = 4173) {
  return new Promise((ready, fail) => {
    const server = createServer(async (request, response) => {
      let pathname;
      try {
        pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
        let file = resolve(root, "." + pathname);
        if (file !== root && !file.startsWith(root + sep)) throw new Error("Outside document root");
        if ((await stat(file)).isDirectory()) {
          if (!pathname.endsWith("/")) return response.writeHead(308, { Location: pathname + "/" }).end();
          file = resolve(file, "index.html");
        }
        const contents = await readFile(file);
        response.writeHead(200, { "Content-Type": mime.get(extname(file)) || "application/octet-stream" }).end(contents);
      } catch {
        const fallback = pathname?.startsWith("/en/") ? "en/404.html" : "404.html";
        const contents = await readFile(resolve(root, fallback)).catch(() => "Build the site first.");
        response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" }).end(contents);
      }
    });
    server.once("error", fail).listen(port, "127.0.0.1", () => ready(server));
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const server = await serve(Number(process.env.PORTFOLIO_PORT || 4173));
  console.log("http://127.0.0.1:" + server.address().port);
}
