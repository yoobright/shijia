import {annotate} from './structured-data.mjs'
import {returnTemplates} from './pack-returns.mjs'
import {frameBoundary} from './instance-frames.mjs'
import {packOverview} from './pack-overview.mjs'
import {gunzipSync} from 'node:zlib'
import {overviewLayouts} from './overview-layouts.mjs'
import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const read = path => readFileSync(path, 'utf8')
// Keep the poster, the shadow field and the registered renders on the
// same revision as the installed geometry. Share the exact URL with
// preload. A change to one plate never invalidates the model or font.
const digest = data => createHash('sha256').update(data).digest('hex').slice(0, 12)
const assetURL = path => path + '?v=' + digest(readFileSync(path))
const source = 'assets/overview.glb.gz'
const rawModel = readFileSync(source)
const modelURL = source + '?v=' + digest(rawModel)
const fieldURL = assetURL('assets/timber-light.bin.gz')
const plates = createHash('sha256')
for (const name of readdirSync('assets/plates').sort()) {
  if (/^(hero|aerial|eave|finial|.+-model)\.webp$/.test(name)) {
    plates.update(name).update(readFileSync('assets/plates/' + name))
  }
}
const glb=gunzipSync(rawModel)
const manifest=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)))
const { outputFiles } = await build({
  absWorkingDir: fileURLToPath(new URL('../src/', import.meta.url)),
  entryPoints: ['catalog.js'],
  plugins: [returnTemplates,frameBoundary],
  bundle: true,
  define: {
    OVERVIEW_LAYOUTS: JSON.stringify(overviewLayouts(manifest)),
    BUDDHA_URL: JSON.stringify(assetURL('assets/buddha.glb')),
    SHELTER_URL: JSON.stringify(fieldURL),
    RENDER_REVISION: JSON.stringify(plates.digest('hex').slice(0, 12))
  },
  minify: true,
  write: false,
  target: 'es2022',
  legalComments: 'none'
})
const js = outputFiles[0].text
const overview = (await build({
  entryPoints:['src/overview-worker.js'], bundle:true, minify:true,
  write:false, target:'es2022', legalComments:'none'
})).outputFiles[0].text
// Inline the shared plate theme in the viewer bundle to keep one stylesheet request.
const css = ['assets/theme.css', 'src/catalog.css', 'src/album.css', 'src/daylight.css'].map(read).join('\n')
const worker = read('src/cover-worker.js')
const version = createHash('sha256').update(js).update(overview).update(css).update(worker).digest('hex').slice(0, 12)
writeFileSync('catalog.js', js)
writeFileSync('catalog.css', css)
writeFileSync('assets/cover-worker.js', worker)
writeFileSync('index.html', read('src/catalog.html').replaceAll('@@version@@', version)
  .replace('@@model@@', modelURL)
  .replace('@@field@@', fieldURL)
  .replaceAll('@@ink@@', assetURL('assets/tower-ink.webp'))
  .replaceAll('@@poster@@', assetURL('assets/poster.webp'))
  .replace("'@@overview@@'",()=>JSON.stringify(overview).replaceAll('<','\\u003c')))

// Keep the root usable by GitHub Pages. Publish only runtime files on Vercel.
const pages = [
  'guide.html', 'interior.html', 'murals.html', 'photoglyphs.html', 'windows.html',
  'robots.txt', 'sitemap.xml'
]
mkdirSync('public', { recursive: true })
for (const file of [...pages, 'catalog.css', 'catalog.js', 'THIRD_PARTY_NOTICES.txt',
  'f2852fc6a9fad2215488b094cb5b4084.txt', 'google36ead8fa55cf17e9.html']) {
  if (file.endsWith('.html')) writeFileSync('public/' + file, annotate(file, read(file)))
  else cpSync(file, 'public/' + file)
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

// Keep the source galleries portable. On the web, request only the photos
// for the current view and let crawlers read the entire HTML before any image.
const galleryDir = 'assets/folio'
mkdirSync(join('public', galleryDir), { recursive: true })
for (const file of ['corners.html', 'plaques.html']) {
  const html = read(file).replace(/data:image\/(jpeg|webp);base64,([A-Za-z0-9+/]+=*)/g, (_, type, data) => {
    const bytes = Buffer.from(data, 'base64')
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 20)
    const path = `${galleryDir}/${hash}.${type}`
    writeFileSync(join('public', path), bytes)
    return path
  })
  writeFileSync(join('public', file), annotate(file, html))
}

// The tracked GitHub Pages entry keeps using the source GLB. The deployment
// build also has a losslessly filtered variant with a content-addressed URL.
const packed=packOverview(glb,manifest)
const revision=digest(packed)
writeFileSync('public/assets/overview.pack.gz',packed)
writeFileSync('public/index.html',read('index.html').replace(
  modelURL,'assets/overview.pack.gz?v='+revision
))
