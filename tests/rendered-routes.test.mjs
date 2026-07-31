import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("smoke", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("production build serves the public homepage", async () => {
  const response = await render("/");
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /Recruiting Intelligence Lab/);
  assert.match(html, /开始 3 分钟体验/);
  assert.match(html, /og-cover\.png/);
  assert.match(
    html,
    /https:\/\/recruiting-intelligence-lab-shawn\.netlify\.app\/og-cover\.png/,
  );
  assert.doesNotMatch(html, /codex-preview/);
});

test("production build supports direct access to the demo", async () => {
  const response = await render("/demo");
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /阅读 JD/);
  assert.match(html, /预生成的模拟输出/);
  assert.match(html, /重新开始/);
});

test("production build supports direct access to the V1.3 showcase", async () => {
  const response = await render("/v13");
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /PUBLIC SHOWCASE/);
  assert.match(html, /岗位工作台/);
  assert.match(html, /V1\.3 Public Showcase/);
  assert.match(html, /预生成 AI 输出/);
  assert.match(
    html,
    /https:\/\/recruiting-intelligence-lab-shawn\.netlify\.app\/og-cover\.png/,
  );
});

test("static export contains all three public routes", async () => {
  const [homepage, demo, v13] = await Promise.all([
    readFile(new URL("../static-dist/index.html", import.meta.url), "utf8"),
    readFile(new URL("../static-dist/demo/index.html", import.meta.url), "utf8"),
    readFile(new URL("../static-dist/v13/index.html", import.meta.url), "utf8"),
  ]);

  assert.match(homepage, /开始 3 分钟体验/);
  assert.match(homepage, /查看 V1\.3 原型/);
  assert.match(homepage, /https:\/\/github\.com\/Recordarsxy\/recruiting-intelligence-lab/);
  assert.match(demo, /阅读 JD/);
  assert.match(demo, /预生成的模拟输出/);
  assert.match(v13, /PUBLIC SHOWCASE/);
  assert.match(v13, /岗位工作台/);
});
