import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

// Generate the same initial React markup used by the browser at build time.
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
  let markup = renderToString(createElement(App))
  for (const [source, asset] of Object.entries(manifest)) {
    if (source.startsWith('src/assets/') && asset.file) {
      markup = markup.replaceAll(`/${source}`, `/${asset.file}`)
    }
  }
  if (markup.includes('/src/assets/')) throw new Error('A prerendered asset is missing from the Vite manifest')
  const html = await readFile('dist/index.html', 'utf8')
  if (!html.includes('<div id="root"></div>')) throw new Error('Root element not found in built HTML')
  await writeFile('dist/index.html', html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`))
  console.log('Prerendered landing page into dist/index.html')
} finally {
  await server.close()
}
