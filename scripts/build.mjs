import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const read = path => readFileSync(path, 'utf8')
const { outputFiles } = await build({
  absWorkingDir: fileURLToPath(new URL('../src/', import.meta.url)),
  entryPoints: ['catalog.js'],
  bundle: true,
  minify: true,
  write: false,
  target: 'es2022',
  legalComments: 'none'
})
const js = outputFiles[0].text
const css = read('src/catalog.css') + '\n' + read('src/album.css')
const worker = read('src/cover-worker.js')
const version = createHash('sha256').update(js).update(css).update(worker).digest('hex').slice(0, 12)
writeFileSync('catalog.js', js)
writeFileSync('catalog.css', css)
writeFileSync('assets/cover-worker.js', worker)
writeFileSync('index.html', read('src/catalog.html').replaceAll('@@version@@', version))
