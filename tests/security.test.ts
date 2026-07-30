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
  it("contains no internal brand name, key-shaped secret, or network request", async () => {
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

    expect(content).not.toContain(internalBrand);
    expect(content).not.toMatch(/\bfetch\s*\(/);
    expect(content).not.toMatch(/(?:sk|api)[-_][a-z0-9]{20,}/i);
    expect(content).not.toMatch(/(?:localhost|127\.0\.0\.1)(?::\d+)?\/(?:api|internal)/i);
  });
});
