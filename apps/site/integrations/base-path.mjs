// Serves the built site from a sub-path, such as GitHub Pages' /<repo>/.
//
// Astro prefixes its own assets with `base`, but the pages, the Lotus theme and its config link to
// root paths (`/docs/overview/`, `/logo.svg`). After the build, this rewrites every root-relative
// URL in the HTML (href, src, srcset, action, meta content and data-* attributes such as the
// search index's) and the `href`s in Lotus's search index to start with `base`. With the
// default base of `/` it does nothing, so `astro dev` is unaffected.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** `/docs/` → `/butter/docs/`; leaves `//host`, already-prefixed and non-root URLs alone. */
function prefix(url, base) {
  if (!url.startsWith("/") || url.startsWith("//")) return url;
  if (url === base || url.startsWith(`${base}/`)) return url;
  return base + url;
}

function rewriteTags(html, base) {
  return html
    .replace(/(\s(?:href|src|action|content|poster|data-[\w-]+)=)(["'])(\/[^"']*)\2/g, (_, attr, q, url) => `${attr}${q}${prefix(url, base)}${q}`)
    .replace(/(\ssrcset=)(["'])([^"']*)\2/g, (_, attr, q, value) =>
      `${attr}${q}${value.split(",").map((part) => part.replace(/^(\s*)(\S+)/, (__, space, url) => space + prefix(url, base))).join(",")}${q}`,
    );
}

/** Rewrites outside code blocks only, so code samples keep the paths users should write. */
export function rewriteHtml(html, base) {
  return html
    .split(/(<pre[\s>][\s\S]*?<\/pre>|<code[\s>][\s\S]*?<\/code>)/)
    .map((piece, i) => (i % 2 ? piece : rewriteTags(piece, base)))
    .join("");
}

export default function basePath() {
  let base = "/";
  return {
    name: "butterui:base-path",
    hooks: {
      "astro:config:done": ({ config }) => {
        base = config.base.replace(/\/+$/, "");
      },
      "astro:build:done": ({ dir, logger }) => {
        if (!base) return;
        const root = fileURLToPath(dir);
        let count = 0;
        for (const entry of fs.readdirSync(root, { withFileTypes: true, recursive: true })) {
          const json = entry.name === "search.json";
          if (!entry.isFile() || !(json || entry.name.endsWith(".html"))) continue;
          const file = path.join(entry.parentPath, entry.name);
          const html = fs.readFileSync(file, "utf8");
          const out = json
            ? html.replace(/("href":")(\/[^"]*)"/g, (_, key, url) => `${key}${prefix(url, base)}"`)
            : rewriteHtml(html, base);
          if (out !== html) {
            fs.writeFileSync(file, out);
            count++;
          }
        }
        logger.info(`Prefixed root links with ${base}/ in ${count} files`);
      },
    },
  };
}
