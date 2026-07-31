import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";

const publicSourceRoots = ["app", "components", "data", "lib", "public"];
const codeExtensions = new Set([".ts", ".tsx", ".css", ".svg", ".json"]);

async function collectFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const target = path.join(directory, entry.name);
      if (entry.isDirectory()) return collectFiles(target);
      return codeExtensions.has(path.extname(entry.name)) ? [target] : [];
    }),
  );
  return nested.flat();
}

describe("public portfolio safety boundary", () => {
  it("contains only the approved origin note and no secret, internal address, visitor input, persistence, or network request", async () => {
    const roots = await Promise.all(
      publicSourceRoots.map(async (root) => {
        try {
          return await collectFiles(root);
        } catch {
          return [];
        }
      }),
    );
    const files = roots.flat();
    const sources = await Promise.all(files.map((file) => readFile(file, "utf8")));
    const content = sources.join("\n");
    const internalBrand = String.fromCharCode(35895, 38706);

    expect(content.split(internalBrand)).toHaveLength(2);
    expect(content).toContain(
      `原版曾在获授权的企业环境中通过本机浏览器扩展连接${internalBrand}；当前公开版无法且不会启动该系统的实际搜索。`,
    );
    expect(content).not.toMatch(/\bfetch\s*\(/);
    expect(content).not.toMatch(/\b(?:XMLHttpRequest|WebSocket|EventSource)\b/);
    expect(content).not.toMatch(/(?:sk|api)[-_][a-z0-9]{20,}/i);
    expect(content).not.toMatch(/(?:localhost|127\.0\.0\.1)(?::\d+)?\/(?:api|internal)/i);
    expect(content).not.toMatch(/\b10(?:\.\d{1,3}){3}\b/);
    expect(content).not.toMatch(/\b192\.168(?:\.\d{1,3}){2}\b/);
    expect(content).not.toMatch(/\b172\.(?:1[6-9]|2\d|3[01])(?:\.\d{1,3}){2}\b/);
    expect(content).not.toMatch(/https?:\/\/[^/\s\"']*(?:internal|intranet|corp)\b/i);
    expect(content).not.toMatch(/<(?:input|textarea|form)\b/i);
    expect(content).not.toMatch(/\b(?:localStorage|sessionStorage|indexedDB)\b/);
  });
});
