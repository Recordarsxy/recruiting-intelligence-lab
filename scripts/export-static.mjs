import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const clientDirectory = path.join(projectRoot, "dist", "client");
const outputDirectory = path.join(projectRoot, "static-dist");
const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("static-export", `${Date.now()}`);

const routes = [
  { pathname: "/", file: "index.html" },
  { pathname: "/demo", file: path.join("demo", "index.html") },
  { pathname: "/v13", file: path.join("v13", "index.html") },
];

const { default: worker } = await import(workerUrl.href);

async function readAsset(request) {
  const pathname = decodeURIComponent(new URL(request.url).pathname).replace(/^\/+/, "");
  const requestedFile = path.resolve(clientDirectory, pathname);
  const clientPrefix = `${path.resolve(clientDirectory)}${path.sep}`;

  if (!requestedFile.startsWith(clientPrefix)) {
    return new Response("Not found", { status: 404 });
  }

  try {
    return new Response(await readFile(requestedFile));
  } catch {
    return new Response("Not found", { status: 404 });
  }
}

async function renderRoute(pathname) {
  const response = await worker.fetch(
    new Request(`https://recruiting-intelligence-lab-shawn.netlify.app${pathname}`, {
      headers: { accept: "text/html" },
    }),
    { ASSETS: { fetch: readAsset } },
    { waitUntil() {}, passThroughOnException() {} },
  );

  if (!response.ok) {
    throw new Error(`Static render failed for ${pathname}: ${response.status}`);
  }

  return response.text();
}

await rm(outputDirectory, { recursive: true, force: true });
await cp(clientDirectory, outputDirectory, { recursive: true });
await rm(path.join(outputDirectory, ".vite"), { recursive: true, force: true });

for (const route of routes) {
  const destination = path.join(outputDirectory, route.file);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, await renderRoute(route.pathname), "utf8");
}

console.log(`Exported ${routes.length} routes to static-dist.`);
