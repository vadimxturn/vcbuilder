import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync } from "node:fs";

const result = await build({
  entryPoints: ["src/App.jsx"],
  bundle: true,
  minify: true,
  format: "iife",
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  write: false,
});
const js = result.outputFiles[0].text.replace(/<\/script/g, "<\\/script");
const html = readFileSync("src/index.template.html", "utf8").replace("<script>/*BUNDLE*/</script>", () => `<script>${js}</script>`);
mkdirSync("dist", { recursive: true });
writeFileSync("dist/index.html", html);
if (existsSync("public")) cpSync("public", "dist", { recursive: true });
console.log(`Built dist/index.html (${(html.length / 1024).toFixed(0)} KB)`);
