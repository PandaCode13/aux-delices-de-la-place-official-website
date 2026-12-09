import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, extname, resolve } from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const vite = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const indexPath = resolve("dist/index.html");
  const html = await readFile(indexPath, "utf8");
  const builtAssets = await readdir(resolve("dist/assets"));
  const rootElement = /<div id="root"><\/div>/;

  if (!rootElement.test(html)) {
    throw new Error('Could not find the empty "#root" element in dist/index.html.');
  }

  async function renderPage(isCataloguePage, outputPath) {
    let renderedApp = renderToString(createElement(App, { isCataloguePage }));
    const sourceImages = [...renderedApp.matchAll(/\/src\/photos\/([^"/?#]+)/g)];

    for (const [, encodedFilename] of sourceImages) {
      const filename = decodeURIComponent(encodedFilename);
      const extension = extname(filename);
      const stem = basename(filename, extension);
      const matches = builtAssets.filter(
        (asset) => asset.startsWith(`${stem}-`) && extname(asset) === extension,
      );

      if (matches.length !== 1) {
        throw new Error(`Could not resolve the built image asset for "${filename}".`);
      }

      renderedApp = renderedApp
        .split(`/src/photos/${encodedFilename}`)
        .join(`/assets/${encodeURIComponent(matches[0])}`);
    }

    let pageHtml = html.replace(rootElement, `<div id="root">${renderedApp}</div>`);
    if (isCataloguePage) {
      const canonicalUrl = "https://test-portfolio-uzmj.onrender.com/catalogue/";
      const title = "Catalogue de la boulangerie — Aux Délices De La Place";
      pageHtml = pageHtml
        .replace(
          /<link rel="canonical" href="[^"]+"\s*\/>/,
          `<link rel="canonical" href="${canonicalUrl}" />`,
        )
        .replace(
          /<meta property="og:url" content="[^"]+"\s*\/>/,
          `<meta property="og:url" content="${canonicalUrl}" />`,
        )
        .replace(
          /<meta property="og:title" content="[^"]+"\s*\/>/,
          `<meta property="og:title" content="${title}" />`,
        )
        .replace(
          /<meta name="twitter:title" content="[^"]+"\s*\/>/,
          `<meta name="twitter:title" content="${title}" />`,
        )
        .replace(/<title>[^<]+<\/title>/, `<title>${title}</title>`);
    }

    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, pageHtml);
  }

  await renderPage(false, indexPath);
  await renderPage(true, resolve("dist/catalogue/index.html"));
  console.log("Pre-rendered the homepage and catalogue page.");
} finally {
  await vite.close();
}
