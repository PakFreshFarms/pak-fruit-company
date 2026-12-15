// Bakes the rendered page into dist/index.html so content paints before JS loads.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { render } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)
const file = resolve(root, 'dist/index.html')
const html = await readFile(file, 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('root placeholder not found')
await writeFile(file, html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`))
await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true })
console.log('✓ prerendered dist/index.html')
