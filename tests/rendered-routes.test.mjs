import assert from "node:assert/strict";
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
    /https:\/\/recruiting-intelligence-lab-shawn\.shawnxu331\.chatgpt\.site\/og-cover\.png/,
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
