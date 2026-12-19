import { readFileSync, readdirSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const files = readdirSync("public");
const read = (name) => readFileSync("public/" + name, "utf8");
const sitemap = read("sitemap.xml");
for (const file of files.filter((f) => f.endsWith(".html"))) {
  const html = read(file);
  const route = file === "index.html" ? "" : file.slice(0, -5);
  if (route !== "404") {
    const canonical = "https://reclaim.cv/" + route;
    assert(sitemap.includes("<loc>" + canonical + "</loc>"), file);
    assert(html.includes('href="' + canonical + '"'), file);
  }
  for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (link.startsWith("#")) {
      assert(html.includes('id="' + link.slice(1) + '"'), link);
      continue;
    }
    if (/^(https?:|mailto:)/.test(link)) continue;
    const path =
      new URL(link, "https://reclaim.cv/").pathname.slice(1) || "index.html";
    assert(
      files.includes(path) || files.includes(path + ".html"),
      file + " missing " + link,
    );
  }
}
for (const file of files.filter((f) => f.endsWith(".css"))) {
  for (const [, url] of read(file).matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    if (!url.startsWith("data:")) assert(existsSync("public/" + url), url);
  }
}
assert(files.includes("404.html"));
console.log("Checked HTML links, assets and sitemap entries.");
