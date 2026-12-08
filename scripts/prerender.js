import { readdir, readFile, writeFile } from "node:fs/promises";
import { basename, extname, resolve } from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const vite = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  let renderedApp = renderToString(createElement(App));
  const indexPath = resolve("dist/index.html");
  const html = await readFile(indexPath, "utf8");
  const builtAssets = await readdir(resolve("dist/assets"));
  const rootElement = /<div id="root"><\/div>/;

  if (!rootElement.test(html)) {
    throw new Error('Could not find the empty "#root" element in dist/index.html.');
  }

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

  await writeFile(
    indexPath,
    html.replace(rootElement, `<div id="root">${renderedApp}</div>`),
  );
  console.log("Pre-rendered the homepage into dist/index.html.");
} finally {
  await vite.close();
}
