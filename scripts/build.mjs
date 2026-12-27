import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { cpSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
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
const css = ['catalog','album','daylight'].map(key=>read('src/'+key+'.css')).join('\n')
const worker = read('src/cover-worker.js')
const version = createHash('sha256').update(js).update(css).update(worker).digest('hex').slice(0, 12)
writeFileSync('catalog.js', js)
writeFileSync('catalog.css', css)
writeFileSync('assets/cover-worker.js', worker)
writeFileSync('index.html', read('src/catalog.html').replaceAll('@@version@@', version))

// Keep the root usable by GitHub Pages. Publish only runtime files on Vercel.
const pages = [
  'index.html', 'corners.html', 'interior.html', 'murals.html',
  'photoglyphs.html', 'plaques.html', 'windows.html'
]
mkdirSync('public', { recursive: true })
for (const file of [...pages, 'catalog.css', 'catalog.js', 'THIRD_PARTY_NOTICES.txt']) {
  cpSync(file, `public/${file}`)
}
// For repeat builds leave byte-identical model chunks and atlas files in
// place. Do not rely on timestamps or file size alone for regenerated plates.
// The full source archive is only used by the offline geometry tools.
// Drop any copy left behind by an older incremental build.
const archive = join('assets', 'yingxian.glb.gz')
rmSync(join('public', archive), { force: true })
cpSync('assets', 'public/assets', {
  recursive: true,
  filter(source, target) {
    if (source === archive) return false
    const prev = statSync(target, { throwIfNoEntry: false })
    return !prev?.isFile() || prev.size !== statSync(source).size ||
      !readFileSync(source).equals(readFileSync(target))
  }
})
