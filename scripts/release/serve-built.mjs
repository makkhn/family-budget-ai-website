#!/usr/bin/env node
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";

const root = process.cwd();
const appRoot = join(root, ".next/server/app");
const publicRoot = join(root, "public");
const nextStaticRoot = join(root, ".next/static");

const portFlag = process.argv.indexOf("--port");
const port = Number(process.env.PORT || (portFlag >= 0 ? process.argv[portFlag + 1] : 3001));
const host = process.env.HOST || "127.0.0.1";

const contentTypes = {
  ".body": "text/plain; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".mov": "video/quicktime",
  ".png": "image/png",
  ".rsc": "text/x-component",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".xml": "application/xml; charset=utf-8",
};

function safeJoin(base, requestPath) {
  const resolvedBase = resolve(base);
  const target = resolve(base, `.${requestPath}`);
  return target.startsWith(resolvedBase) ? target : null;
}

function isFile(filePath) {
  return Boolean(filePath && existsSync(filePath) && statSync(filePath).isFile());
}

function appRouteFile(pathname) {
  if (pathname === "/" || pathname === "") {
    return join(appRoot, "index.html");
  }

  if (pathname === "/robots.txt") {
    return join(appRoot, "robots.txt.body");
  }

  if (pathname === "/sitemap.xml") {
    return join(appRoot, "sitemap.xml.body");
  }

  const cleanPath = pathname.replace(/^\/+|\/+$/g, "");
  const htmlFile = join(appRoot, `${cleanPath}.html`);
  if (isFile(htmlFile)) {
    return htmlFile;
  }

  const indexFile = join(appRoot, cleanPath, "index.html");
  if (isFile(indexFile)) {
    return indexFile;
  }

  return join(appRoot, "_not-found.html");
}

function sendFile(response, filePath) {
  if (!isFile(filePath)) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  const extension = extname(filePath);
  const contentType = filePath.endsWith("sitemap.xml.body")
    ? "application/xml; charset=utf-8"
    : contentTypes[extension] || "application/octet-stream";

  response.writeHead(200, {
    "Cache-Control": "no-store",
    "Content-Type": contentType,
  });
  createReadStream(filePath).pipe(response);
}

const server = createServer((request, response) => {
  const { pathname } = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);

  if (pathname.startsWith("/_next/static/")) {
    sendFile(response, safeJoin(nextStaticRoot, pathname.slice("/_next/static".length)));
    return;
  }

  const publicFile = safeJoin(publicRoot, pathname);
  if (isFile(publicFile)) {
    sendFile(response, publicFile);
    return;
  }

  sendFile(response, appRouteFile(pathname));
});

server.listen(port, host, () => {
  console.log(`Static preview ready at http://${host}:${port}`);
});
