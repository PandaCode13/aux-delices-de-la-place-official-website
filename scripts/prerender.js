import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const vite = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const renderedApp = renderToString(createElement(App));
  const indexPath = resolve("dist/index.html");
  const html = await readFile(indexPath, "utf8");
  const rootElement = /<div id="root"><\/div>/;

  if (!rootElement.test(html)) {
    throw new Error('Could not find the empty "#root" element in dist/index.html.');
  }

  await writeFile(
    indexPath,
    html.replace(rootElement, `<div id="root">${renderedApp}</div>`),
  );
  console.log("Pre-rendered the homepage into dist/index.html.");
} finally {
  await vite.close();
}
