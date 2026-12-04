import { mkdir, readFile, writeFile } from "node:fs/promises";
import { PROJECTS, PROFILE } from "../src/portfolio/data.ts";

const dist = new URL("../dist/", import.meta.url);
const html = await readFile(new URL("index.html", dist), "utf8");
const routes = [
  {
    path: "resume",
    title: "Résumé",
    description: "Project-focused résumé for Ashutosh Sharma, AI/ML Engineer.",
  },
  ...PROJECTS.map((project) => ({
    path: `projects/${project.id}`,
    title: project.title,
    description: project.summary,
  })),
  { path: "auth", title: "Sign in", private: true },
  { path: "dashboard", title: "Dashboard", private: true },
];
const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const noindex = (content) =>
  content.replace('content="index, follow"', 'content="noindex, follow"');

for (const route of routes) {
  const url = new URL(route.path, PROFILE.website).href;
  const title = escape(`${route.title} | ${PROFILE.name}`);
  const description = escape(route.description ?? "Portfolio account access.");
  const page = html
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /(property="og:title"\s+content=")[^"]+/,
      (_, prefix) => prefix + title,
    )
    .replace(
      /((?:name="description"|property="og:description")\s+content=")[^"]+/g,
      (_, prefix) => prefix + description,
    )
    .replace(
      /((?:rel="canonical" href|property="og:url" content)=")[^"]+/g,
      (_, prefix) => prefix + url,
    );
  const dir = new URL(`${route.path}/`, dist);
  await mkdir(dir, { recursive: true });
  await writeFile(
    new URL("index.html", dir),
    route.private ? noindex(page) : page,
  );
}

// Pages serves this shell for unknown paths. React Router renders the actual
// 404 in place and retains the requested URL, query, fragment and history.
await writeFile(
  new URL("404.html", dist),
  noindex(html).replace(/\s*<link rel="canonical"[^>]+>/, ""),
);
const urls = [
  PROFILE.website,
  ...routes
    .filter((route) => !route.private)
    .map((route) => new URL(route.path, PROFILE.website).href),
];
await writeFile(
  new URL("sitemap.xml", dist),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${escape(url)}</loc></url>`).join("\n")}\n</urlset>\n`,
);
