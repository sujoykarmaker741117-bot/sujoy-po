import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const outputDirectory = new URL('../dist/', import.meta.url)
const htmlPath = new URL('index.html', outputDirectory)
const manifestPath = new URL('.vite/manifest.json', outputDirectory)

const vite = await createServer({
  appType: 'custom',
  server: {
    middlewareMode: true,
  },
})

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
  const renderedApp = renderToString(createElement(App))
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
  let html = await readFile(htmlPath, 'utf8')

  for (const asset of Object.values(manifest)) {
    if (!asset.src || !asset.file || !asset.src.startsWith('src/')) continue

    const developmentUrl = `/${asset.src}`
    const encodedDevelopmentUrl = encodeURI(developmentUrl)
    const productionUrl = `/${asset.file}`
    html = html.replaceAll(developmentUrl, productionUrl)
    html = html.replaceAll(encodedDevelopmentUrl, productionUrl)
  }

  const root = '<div id="root"></div>'
  if (!html.includes(root)) {
    throw new Error('Could not find the app root in dist/index.html')
  }

  await writeFile(htmlPath, html.replace(root, `<div id="root">${renderedApp}</div>`))
} finally {
  await vite.close()
}
