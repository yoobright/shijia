// Use the published image URLs, after the portable galleries have been split.
// Credits and licenses stay in the same source as the photos the visitor sees.
function photographs(file, html) {
  if (file === 'corners.html' || file === 'plaques.html') {
    const rows = JSON.parse(html.match(/<script [^>]*type="application\/json"[^>]*>(.*?)<\/script>/s)[1])
    return rows.map(row => {
      if (file === 'corners.html') return {
        src: row.pair[0], caption: row.area + ' · ' + row.title,
        author: row.author, source: row.source, license: row.link
      }
      // Use the initial view of each plaque, not each projective correction.
      const photo = row.photos[0]
      return {src: photo.src, caption: row.location + ' · ' + row.title,
        author: photo.by, source: photo.url, license: photo.terms}
    })
  }
  const pairs = file === 'windows.html' || file === 'murals.html'
  const blocks = pairs ? /<section id="[^"]+">.*?<\/section>/gs : /<figure\b[^>]*>.*?<\/figure>/gs
  const photos = []
  for (const [block] of html.matchAll(blocks)) {
    const image = block.match(/<img [^>]*src="assets\/[^"]+\.webp[^"]*"[^>]*>/)
    if (!image) continue
    const [source, author] = pairs
      ? block.match(/摄影 <a [^>]*href="([^"]+)"[^>]*>© ([^<]+)<\/a>/).slice(1)
      : block.match(/<a href="([^"]+)">([^<]+) 摄影<\/a>/).slice(1)
    photos.push({
      src: image[0].match(/src="([^"]+)"/)[1],
      caption: image[0].match(/alt="([^"]+)"/)[1],
      author, source, license: block.match(/href="(https:\/\/creativecommons\.org\/licenses\/[^"]+)"/)[1]
    })
  }
  return photos
}

export function annotate(file, html) {
  return html.replace(/<script type="application\/ld\+json">(.*?)<\/script>/s, (_, json) => {
    const schema = JSON.parse(json)
    const [page] = schema['@graph']
    const photos = photographs(file, html).map(({src, caption, author, source, license}) => ({
      '@type': 'ImageObject', contentUrl: new URL(src, page.url).href,
      caption, about: page.about, creator: {'@type': 'Person', name: author},
      creditText: '摄影 © ' + author, copyrightNotice: '© ' + author,
      // The source lists the rights for this specific photo. The CC deed gives the terms.
      license, acquireLicensePage: source, isBasedOn: source
    }))
    if (file === 'guide.html') {
      const article = {
        '@type': 'Article', '@id': page.url + '#article', headline: page.name,
        description: page.description, inLanguage: page.inLanguage, about: page.about,
        mainEntityOfPage: {'@id': page['@id']}, image: photos
      }
      page.mainEntity = {'@id': article['@id']}
      schema['@graph'].push(article)
    } else if (photos.length) {
      page.image = photos
    }
    return '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>'
  })
}
