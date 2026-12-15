import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";

// One page per route. Titles/descriptions follow the original vcbuilderinc.com pages.
const ROUTES = [
  { file: "index.html", path: "/", title: "VC Builders Sacramento General Contractor", desc: "VC Builders is a licensed Sacramento contractor for windows, doors, siding, stucco, dry rot repair, kitchen and bathroom remodeling, and painting. Free estimates. Lic. #972224." },
  { file: "about.html", path: "/about", title: "About VC Builders | Sacramento General Contractor", desc: "Learn about VC Builders, a trusted Sacramento general contractor dedicated to quality craftsmanship, reliable service, and expert home construction and remodeling." },
  { file: "services.html", path: "/services", title: "Sacramento Remodeling & Construction Services | VC Builders", desc: "Explore VC Builders' remodeling and construction services in Sacramento including kitchen remodels, bathroom renovations, siding, windows, and home improvements." },
  { file: "projects.html", path: "/projects", title: "Recently Completed Projects | VC Builders", desc: "Recently completed siding, kitchen, and bathroom remodeling projects by VC Builders across Sacramento, Folsom, Rocklin, and Loomis." },
  { file: "contact.html", path: "/contact", title: "Contact VC Builders | Sacramento General Contractor", desc: "Contact VC Builders for remodeling and construction services in Sacramento. Request a free estimate for your kitchen, bathroom, siding, or home renovation project." },
  { file: "privacy-policy.html", path: "/privacy-policy", title: "Privacy Policy | VC Builders", desc: "How VC Builder collects, uses, and protects the information you share through our website." },
];
const SITE = "https://vcbuilderinc.com";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
const result = await build({
  entryPoints: ["src/App.jsx"], bundle: true, minify: true, format: "iife", jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' }, write: false,
});
const js = result.outputFiles[0].text;
const hash = createHash("sha1").update(js).digest("hex").slice(0, 10);
writeFileSync(`dist/app.${hash}.js`, js);

const tpl = readFileSync("src/index.template.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
for (const r of ROUTES) {
  let html = tpl
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(r.desc)}">\n<link rel="canonical" href="${SITE}${r.path === "/" ? "/" : r.path}">\n<meta property="og:title" content="${esc(r.title)}">\n<meta property="og:description" content="${esc(r.desc)}">`)
    .replace("<script>/*BUNDLE*/</script>", `<script src="/app.${hash}.js" defer></script>`);
  if (r.path !== "/") html = html.replace(/<link rel="preload" as="image" href="\/img\/hero\.webp">\n?/, "");
  writeFileSync(`dist/${r.file}`, html);
}
if (existsSync("public")) cpSync("public", "dist", { recursive: true });
console.log(`Built ${ROUTES.length} pages + app.${hash}.js (${(js.length / 1024).toFixed(0)} KB)`);
