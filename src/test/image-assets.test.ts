import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const SOURCES = ["src/components/site.tsx", "src/components/robot-image.tsx"];

function filesIn(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? filesIn(full) : [full];
  });
}

function imagePathsIn(source: string): string[] {
  const text = readFileSync(source, "utf8");
  const found: string[] = [];
  for (const match of text.matchAll(/"(\/images\/[^"]+)"/g)) {
    const url = match[1];
    if (url) found.push(url);
  }
  return found;
}

describe("Images ship with the repository", () => {
  it("never references Lovable CDN asset pointers", () => {
    for (const source of SOURCES) {
      const text = readFileSync(source, "utf8");
      expect(text).not.toContain(".asset.json");
      expect(text).not.toContain("__l5e");
    }
  });

  it("serves every picture from public/images", () => {
    const paths = new Set(imagePathsIn(SOURCES[0] ?? "").concat(imagePathsIn(SOURCES[1] ?? "")));
    expect(paths.size).toBeGreaterThanOrEqual(20);
    for (const path of paths) {
      expect(existsSync(join("public", path))).toBe(true);
    }
  });

  it("keeps the public directory free of pointer files", () => {
    expect(filesIn("public").some((file) => file.endsWith(".asset.json"))).toBe(false);
  });
});
