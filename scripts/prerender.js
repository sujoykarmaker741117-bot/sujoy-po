import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import react from '@vitejs/plugin-react'
import { createServer } from 'vite'

const outputDirectory = new URL('../dist/', import.meta.url)
const htmlPath = new URL('index.html', outputDirectory)
const manifestPath = new URL('.vite/manifest.json', outputDirectory)

const vite = await createServer({
  configFile: false,
  appType: 'custom',
  plugins: [react()],
  server: {
    middlewareMode: true,
  },
})

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
  let renderedApp = renderToString(createElement(App))
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
  let html = await readFile(htmlPath, 'utf8')

  for (const asset of Object.values(manifest)) {
    if (!asset.src || !asset.file || !asset.src.startsWith('src/')) continue

    const developmentUrl = `/${asset.src}`
    const encodedDevelopmentUrl = encodeURI(developmentUrl)
    const productionUrl = `/${asset.file}`
    renderedApp = renderedApp.replaceAll(developmentUrl, productionUrl)
    renderedApp = renderedApp.replaceAll(encodedDevelopmentUrl, productionUrl)
  }

  const root = '<div id="root"></div>'
  if (!html.includes(root)) {
    throw new Error('Could not find the app root in dist/index.html')
  }

  await writeFile(htmlPath, html.replace(root, `<div id="root">${renderedApp}</div>`))
} finally {
  await vite.close()
}
