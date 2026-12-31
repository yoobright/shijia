// Run after npm run build. Check the static response, before any viewer JS.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const read = file => readFileSync(file, 'utf8')
const base = 'https://shijia.zhaoxiang.work/'
const mirror = 'https://shijia.zhaoxiang.app/'
// Search Console checks this file directly. It is not a content page.
const verification = 'google36ead8fa55cf17e9.html'
assert.equal(read(verification).trim(), 'google-site-verification: ' + verification)
assert.equal(read('public/' + verification), read(verification))
const files = readdirSync('.').filter(file => file.endsWith('.html') && file !== verification)
const urls = files.map(file => base + (file === 'index.html' ? '' : file))
for (const file of ['sitemap.xml', 'robots.txt']) assert.equal(read(file), read('public/' + file))
const locations = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
assert.deepEqual(locations.sort(), [...urls].sort(), 'List each public page once, without hashes or query strings')
const sitemaps = [...read('robots.txt').matchAll(/^Sitemap:\s*(\S+)/gmi)].map(m => m[1])
assert.deepEqual(sitemaps, [base + 'sitemap.xml'])

const titles = new Set(), descriptions = new Set()
const pages = new Map()
let photoCount = 0
const checkAsset = url => {
  assert.equal(new URL(url).origin, new URL(base).origin)
  const path = new URL(url).pathname
  assert.ok(path.startsWith('/assets/') && existsSync('public' + path), url)
}
function checkPhoto(photo, file) {
  assert.equal(photo['@type'], 'ImageObject')
  checkAsset(photo.contentUrl)
  assert.ok(photo.caption && photo.creator.name && photo.creditText && photo.isBasedOn, file)
  assert.equal(photo.copyrightNotice, '© ' + photo.creator.name, file)
  assert.match(photo.license, /^https:\/\/creativecommons\.org\/licenses\//)
  assert.equal(photo.acquireLicensePage, photo.isBasedOn, file)
  assert.equal(new URL(photo.acquireLicensePage).protocol, 'https:', file)
  photoCount++
}
for (const [i, file] of files.entries()) {
  const html = read('public/' + file)
  assert.doesNotMatch(html, /https?:\/\/[^/\s"]+\.vercel\.app\b/i, file)
  const url = urls[i]
  const get = pattern => {
    const matches = [...html.matchAll(pattern)]
    assert.equal(matches.length, 1, file + ' expected one ' + pattern)
    return matches[0][1]
  }
  const title = get(/<title>([^<]+)<\/title>/g)
  const description = get(/<meta name="description" content="([^"]+)"/g)
  assert.ok(title.includes('应县木塔') && !titles.has(title), file)
  assert.ok(!descriptions.has(description), file)
  titles.add(title)
  descriptions.add(description)
  assert.equal(get(/<link rel="canonical" href="([^"]+)"/g), url)
  assert.equal(get(/<link rel="alternate" href="([^"]+)"/g), url.replace(base, mirror))
  assert.equal(get(/<meta property="og:url" content="([^"]+)"/g), url)
  assert.equal(get(/<meta property="og:title" content="([^"]+)"/g), title)
  assert.equal(get(/<meta property="og:description" content="([^"]+)"/g), description)
  assert.doesNotMatch(html, /<meta name="robots"[^>]*(noindex|nofollow)/i)
  const image = get(/<meta property="og:image" content="([^"]+)"/g)
  assert.ok(image.startsWith(base) && existsSync('public/' + image.slice(base.length)), file)
  const schema = JSON.parse(get(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))
  const page = schema['@graph'].find(item => item.url === url && /Page$/.test(item['@type']))
  assert.equal(page?.name, title, file)
  assert.equal(page.description, description)
  const byType = type => schema['@graph'].find(item => item['@type'] === type)
  assert.equal(page.isPartOf['@id'], base + '#site', file)
  if (file === 'index.html') {
    const site = byType('WebSite')
    assert.equal(site['@id'], page.isPartOf['@id'])
    assert.equal(site.url, base)
    assert.equal(site.sameAs, mirror)
    const tower = byType('LandmarksOrHistoricalBuildings')
    assert.ok(tower.alternateName.includes('Yingxian Wooden Pagoda'))
    const model = byType('3DModel')
    assert.equal(page.mainEntity['@id'], model['@id'])
    assert.equal(model.about['@id'], tower['@id'])
    checkAsset(model.encoding.contentUrl)
    const roofPhoto = schema['@graph'].find(item => item['@id'] === base + '#roof-photo')
    checkPhoto(roofPhoto, file)
    for (const ref of page.image) {
      const asset = schema['@graph'].find(item => item['@id'] === ref['@id'])
      assert.equal(asset['@type'], 'ImageObject')
      checkAsset(asset.contentUrl)
    }
    assert.match(html, /id="poster"[^>]*src="assets\/tower-ink\.webp\?v=/)
  } else {
    const trail = byType('BreadcrumbList')
    assert.equal(page.breadcrumb['@id'], trail['@id'])
    assert.deepEqual(trail.itemListElement.map(({position,item}) => [position,item]), [[1,base],[2,url]])
    assert.ok(html.includes('aria-label="面包屑"') && html.includes('aria-current="page"'), file)
    if (file === 'guide.html') assert.equal(page.mainEntity['@id'], byType('Article')['@id'])
    if (file !== 'photoglyphs.html') {
      const photos = (byType('Article') || page).image
      assert.ok(Array.isArray(photos) && photos.length, file)
      for (const photo of photos) checkPhoto(photo, file)
    }
  }
  const body = html.replace(/<(template|script|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
  assert.equal((body.match(/<h1\b/g) || []).length, 1, file)
  const links = [...body.matchAll(/<a\b[^>]*?href="([^"]+)"/g)].map(m => new URL(m[1], url))
  pages.set(url, links.map(a => a.origin + a.pathname))
}
for (const url of urls) {
  if (url === base) continue
  assert.ok(pages.get(base).includes(url), 'Missing static link to ' + url)
  assert.ok(pages.get(url).includes(base), 'Missing home link on ' + url)
}

// Compare every externalized photo to the original bytes in the portable HTML.
let checked = 0
for (const file of ['corners.html', 'plaques.html']) {
  const html = read('public/' + file)
  const source = [...read(file).matchAll(/data:image\/(?:webp|jpeg);base64,([A-Za-z0-9+/=]+)/g)]
  // JSON-LD also refers to gallery images. Count only the original gallery payload.
  const payload = html.match(/<script [^>]*type="application\/json"[^>]*>(.*?)<\/script>/s)[1]
  const images = [...payload.matchAll(/assets\/folio\/[a-f0-9]+\.(?:webp|jpeg)/g)]
  assert.ok(source.length > 0 && !html.includes('data:image/'), file)
  assert.equal(images.length, source.length, file)
  for (const [i, [path]] of images.entries()) {
    assert.ok(readFileSync('public/' + path).equals(Buffer.from(source[i][1], 'base64')), path)
    checked++
  }
  const data = JSON.parse(payload)
  const targets = [...html.matchAll(/<a href="#([^"]+)"/g)].map(m => m[1])
  assert.deepEqual(targets, data.map(row => row.key || row.k + '/1'), file + ' directory order')
}
console.log('Verified %d canonical pages, %d photo credits, links and %d lossless gallery images', files.length, photoCount, checked)
