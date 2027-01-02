import {photoSun,porchLightViews} from './photo-sun.js'
import {hipStudies} from './roof-tiles.js'
import {ridgeViews,tileViews,tileGroups,tickGuide} from './tile-views.js'
import tileRows from './eave-rows.json'
import {angles} from './angles.js'
import {bracketPhotos, eaves, eaveViews, windowHeads, terminals, terminalKey} from './eaves.js'
import {frames} from './frames.js'
const surfaceVersion=typeof RENDER_REVISION==='undefined'?'':'?v='+RENDER_REVISION
const galleryRenders=new Set(['hero.webp','aerial.webp','eave.webp','finial.webp'])
const plateURL = file => 'assets/plates/' + file + (
  file.endsWith('-model.webp')||galleryRenders.has(file) ? surfaceVersion : '?v=murals19')
const shi = '<a href="https://doi.org/10.3390/buildings14051472" target="_blank" rel="noopener noreferrer">Lu Shi 等，2024，Buildings 14(5)，图 7</a>'
const li = '<a href="https://doi.org/10.12329/20969368.2021.02009" target="_blank" rel="noopener noreferrer">李泽辉等，2021</a>'
const collection = {
  draw: ['图纸对照', [
    ['control.png', '首层柱网与南北剖面', '三个八角形分别标出副阶、外槽与内槽。右图自南侧地坪起算，刹尖标高为 65.770 米。',
      '据 ' + li + ' 的柱脚面阔及 ' + shi.replace('图 7', '表 2') + ' 的分段高度绘制。']
  ]],
  photos: ['图册', [
    ['hero.webp', '南偏东全景', '首层副阶多出一道檐。沿塔身向上看，五层明层之间还藏着四层暗层。'],
    ['aerial.webp', '西北鸟瞰', '顶层八条脊在刹座下交会。其余五道檐沿八角形柱网逐层向外展开。'],
    ['eave.webp', '二层转角铺作', '观察转角处的斜栱、出挑的角梁，以及上下两层之间承托平座的铺作。'],
    ['finial.webp', '塔刹与八道铁链', '沿腰箍看覆钵的镂孔，再向上数五重相轮。八条铁链从刹身向各条屋脊垂落，链节与垂度为造型推拟。']
  ]]
}
// The first camera is the landing view. Other angles can start the same
// floor-by-floor study. On c2, "bracket" is a bay, not the corner.
const cornerCameras = {
  e0: ['e0'], e1: ['e1'], e2: [bracketPhotos.corner[0]],
  e3: ['b3', 'e3', 'c3'], e4: ['wing4', 'wing4b', 'wing4f', 'wing4s'], e5: ['wing5']
}
const cornerSpot = id => id === bracketPhotos.corner[0] ? bracketPhotos.corner[1] : 'bracket'
const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi))
const padded = n => String(n).padStart(2, '0')
let dispose

export function closeAlbum() {
  dispose?.()
}

export function openAlbum(kind, cameraId = 'porch', onCamera, {previous, ...state} = {}) {
  closeAlbum()
  const modal = document.querySelector('#modal')
  const body = modal.querySelector('#modalBody')
  const compare = kind === 'alignment'
  const floor = compare && eaveViews.find(a => a.id === cameraId)
  const frame = compare && frames.find(a => a.id === cameraId)
  const tile = compare && tileViews.find(a => a.id === cameraId)
  const group = tile ? tileGroups(tile) : frame ? frames : floor ? eaves : null
  const current = tile ? group.find(g => g.face === tile.face) : frame || (floor?.floor ? eaves.find(a => a.id === floor.floor) : floor)
  const directions = tile ? tileViews.filter(a => a.face === tile.face) : current?.direction ? eaveViews.filter(a => (a.floor || a.id) === current.id) : []
  const angle = compare ? (tile || frame || floor || angles.find(a => a.id === cameraId) || angles[0]) : null
  const lastFloor = floor?.id || state.lastFloor || eaves[0].id
  const lastFrame = frame?.id || state.lastFrame || frames[0].id
  const headView = floor && windowHeads[current.id]?.[0] === angle.id ? windowHeads[current.id][1] : null
  const brackets = Object.entries(bracketPhotos).filter(([, [id]]) => id === angle?.id)
  const south = angle?.id === 'south'
  const fileFor = part => (angle.prefix || angle.id) + '-' + part + '.webp'
  const views = compare ? [[angle.full || '全图'], ...angle.spots] : []
  const [title, pages] = compare ? ['实景叠合', [[fileFor('real'), angle.title, angle.caption, angle.credit]]] : collection[kind]
  const photos = kind === 'photos'
  const signal = new AbortController()
  const on = (el, name, fn, options = {}) => el.addEventListener(name, fn, { ...options, signal: signal.signal })
  const root = document.createElement('div')
  root.className = 'folio folio-' + kind
  const heading = modal.querySelector('#heading')
  heading.textContent = title
  let cameras
  function savePosition() {
    positions[Number(blend)] = slider.valueAsNumber
  }
  function switchCamera(id, selector) {
    const bracket = selector === '.fo-floors' && floor &&
      cornerCameras[current.id]?.includes(angle.id) && views[activeView]?.[6] === cornerSpot(angle.id)
    const casement = headView && views[activeView]?.[6] === 'casement' &&
      selector === '.fo-floors' && windowHeads[id]
    const corner = selector === '.fo-floors' && (angle.id === 'crest4' || angle.id === 'crest5' || views[activeView]?.[6] === 'terminal')
    const infill = selector === '.fo-floors' && views[activeView]?.[6] === 'infill'
      && eaveViews.find(v => (v.floor || v.id) === id && v.infillView)
    const rafters = selector === '.fo-floors' && floor &&
      (views[activeView]?.[6] === 'end-cut' || (angle.id === 'wing4' && views[activeView]?.[6] === 'soffit'))
    if (bracket) id = cornerCameras[id][0]
    else if (rafters) id = id === 'e4' ? 'wing4' : id === 'e5' ? 'crest5' : id
    else if (corner) id = terminals[group.findIndex(g => g.id === id)]
    if (infill) id = infill.id
    if (casement) id = casement[0]
    if (id === angle.id) return
    savePosition()
    const paired=angle?.id.startsWith('wing4')&&id.startsWith('wing4')
    const spot=bracket?cornerSpot(id):rafters?(id==='wing4'?'soffit':'end-cut'):
      paired?'bracket':corner&&id!=='crest4'?'terminal':infill?'infill':casement?'casement':views[activeView]?.[6]==='ridge' && tileViews.some(t=>t.id===id&&t.face==='nw') ? 'ridge' : undefined
    onCamera?.(id,spot)
    // Carry just the last displayed bitmap across rapid camera changes.
    openAlbum(kind, id, onCamera, {previous: previous || (ready && bitmap),
      blend, positions, lastFloor, lastFrame,spot,
      counting: ticks ? !ticks.hasAttribute('hidden') : state.counting})
    modal.querySelector(selector + ' [aria-pressed=true]')?.focus({preventScroll:true})
  }
  if (compare) {
    root.dataset.camera = angle.id
    if (group) root.classList.add('fo-eaves')
    if (tile) root.classList.add('fo-tiles')
    if (frame) root.classList.add('fo-frame')
    if (directions.length) root.classList.add('fo-multi')
    cameras = document.createElement('div')
    cameras.className = 'fo-cameras'
    cameras.setAttribute('role', 'group')
    cameras.setAttribute('aria-label', '实景机位')
    const camerasByGroup = [
      {id:'frames', label:'梁柱', title:'梁柱与斗栱'},
      {id:'eaves', label:'檐下', title:'檐下近照，按楼层切换'},
      ...angles.map(a => a.id === 'nw' ? {id:'se2', label:'瓦口', title:'各面瓦当与滴水'} : a)
    ]
    for (const item of camerasByGroup) {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.textContent = item.label
      btn.dataset.camera = item.id
      btn.title = item.title
      btn.setAttribute('aria-pressed', item.id === 'frames' ? !!frame : item.id === 'eaves' ? !!floor : item.id === 'se2' ? !!tile || angle.id === 'nw' : item === angle)
      cameras.append(btn)
      on(btn, 'click', () => {
        if (item.id === 'se2' && tile) return
        const matchingFloor = south && activeView > 0 ? eaves[activeView - 1]?.id : null
        const target = item.id === 'frames' ? lastFrame : item.id === 'eaves' ? matchingFloor || lastFloor : item.id
        switchCamera(target, '.fo-cameras')
      })
    }
    heading.after(cameras)
  }
  root.innerHTML = `
    <div class="fo-stage">
      <div class="fo-field" tabindex="0" role="group" aria-label="图像区，可滚轮或双指缩放，放大后拖动查看">
        <div class="fo-bitmap">
          <img class="fo-photo" draggable="false" alt="">
          ${tile?.marks ? tickGuide(tile) : ''}
          ${compare ? '<img class="fo-model" draggable="false" alt="同机位模型">' : ''}
          ${tile?.marks ? tickGuide(tile,true) : ''}
        </div>
        ${compare ? `<div class="fo-rule"><span>‹ ›</span></div>
          <span class="fo-tag">${tile?.observed ? `实景约 ${tile.observed} 枚` : '实景'}</span>
          <span class="fo-tag fo-right">${tile?.count ? `模型 ${tile.count} 枚` : '模型'}</span>
          ${tile?.marks ? '<button type="button" class="fo-mark" aria-pressed="false">计数线</button>' : ''}
          <div class="fo-guide" hidden></div>` : ''}
      </div>
      <span class="fo-status" role="status"></span>
      ${photos ? '<button type="button" class="fo-turn fo-prev" aria-label="上一张">‹</button><button type="button" class="fo-turn fo-next" aria-label="下一张">›</button>' : ''}
    </div>
    <div class="fo-side">
      <div class="fo-heading" aria-live="polite">
        <span class="fo-count"></span><h3></h3>
      </div>
      ${compare ? `<div class="fo-controls">
        ${group ? `<div class="fo-floors" role="group" aria-label="${tile ? '瓦口朝向' : frame ? '梁柱机位' : '檐下楼层'}">
          ${group.map(a => `<button type="button" data-camera="${a.id}" aria-pressed="${a === current}">${a.label}</button>`).join('')}
        </div>` : ''}
        ${directions.length ? `<div class="fo-directions" role="group" aria-label="${current.label}${tile ? '楼层' : '檐下机位'}">
          ${directions.map(a => `<button type="button" data-camera="${a.id}" aria-pressed="${a === angle}" title="${a.title}">${a.direction}</button>`).join('')}
        </div>` : ''}
        <div class="fo-views" role="group" aria-label="${south ? '部位' : '局部'}快速定位" ${views.length < 2 ? 'hidden' : ''}>
          ${views.map(([name], i) => `<button type="button" aria-pressed="${!i}" title="${i ? '定位到' + name + (angle.measures?.[i - 1] ? '檐口' : '') : '适应窗口'}">${name}</button>`).join('')}
        </div>
        <div class="fo-switch fo-modes" role="group" aria-label="对照方式">
          <button type="button" aria-pressed="true" title="拖动分界线进行卷帘对照">左右对照</button>
          <button type="button" aria-pressed="false">透明叠合</button>
        </div>
        <label class="fo-range">
          <span>分界位置</span><output>50%</output>
          <input type="range" min="0" max="100" step="1" value="50" aria-label="分界位置">
        </label></div>` :
        `<div role="group" class="fo-pages" aria-label="${title}选页" ${pages.length < 2 ? 'hidden' : ''}>
          ${pages.map(([file, name], i) => `<button type="button" aria-label="${name}" title="${name}">${photos ?
            `<img src="${plateURL(file)}" decoding="async" fetchpriority="${i ? 'low' : 'auto'}" alt="" draggable="false">` : `<span>${padded(i + 1)}</span>${name}`}</button>`).join('')}
        </div>`}
      <div class="fo-zoom" role="group" aria-label="缩放">
        <button type="button" aria-label="缩小">−</button>
        <button type="button" aria-label="适应窗口" title="恢复到适应窗口">适屏</button>
        <button type="button" aria-label="放大">＋</button>
      </div>
      <p class="fo-caption"></p>
      <p class="fo-credit"></p>
    </div>`
  body.replaceChildren(root)
  body.scrollTop = 0

  const $ = sel => root.querySelector(sel)
  const field = $('.fo-field')
  const bitmap = $('.fo-bitmap')
  let main = $('.fo-photo')
  const layer = $('.fo-model')
  const status = $('.fo-status')
  const tags = root.querySelectorAll('.fo-tag')
  const slider = $('.fo-range input')
  const rule = $('.fo-rule')
  const output = $('.fo-range output')
  const [minus, fit, plus] = root.querySelectorAll('.fo-zoom button')
  const choices = [...root.querySelectorAll('.fo-pages button')]
  const modes = [...root.querySelectorAll('.fo-modes button')]
  const presets = [...root.querySelectorAll('.fo-views button')]
  const ticks = $('.fo-original')
  const modelTicks = $('.fo-projected')
  // The two rulers may have different pitches. Hide whole numbers
  // straddling the wipe so adjacent halves never read as one label.
  const labels=ticks?[ticks,modelTicks].flatMap((svg,side)=>{
    const em=Number(svg.getAttribute('font-size'))
    return Array.from(svg.querySelectorAll('text'),el=>({
      el,side,x:Number(el.getAttribute('x')),half:em*(el.textContent.length===1?.47:.80)
    }))
  }):[]
  const guide = $('.fo-guide')
  const pointers = new Map()
  let activeView = 0
  const positions = state.positions || [50, 50]
  let page = 0, blend = state.blend ?? false, scale = 1, dx = 0, dy = 0
  let left = 0, span = 1, action = '', start = null
  const maxScale = 7
  let ready = false, requested, animation = 0, layout = null, dividerX = 0
  if (previous) {
    previous.setAttribute('aria-hidden', 'true')
    status.before(previous)
  }

  // Keep every gesture delta but update the DOM only once per frame.
  // Moving the wipe alone never remeasures or resizes the pictures.
  let needsLayout = false
  function schedule(full = false) {
    needsLayout ||= full
    if (!animation) animation = requestAnimationFrame(() => {
      animation = 0
      if (needsLayout || !layout) render()
      else wipe()
      needsLayout = false
    })
  }

  // Both images share one transform. The dividing line follows the visible
  // portion of the plate so it remains reachable after panning and zooming.
  function render() {
    if (!ready) return
    const w = field.clientWidth, h = field.clientHeight
    if (!w || !h) return
    const aspect = main.naturalWidth / main.naturalHeight || .75
    const fitted = Math.min(w, h * aspect)
    if (activeView > 0) {
      const [, cx, cy, sw, sh] = views[activeView]
      const [iw, ih] = angle.size
      const byWidth = w * iw / (fitted * sw)
      const byHeight = sh ? h * ih / (fitted / aspect * sh) : Infinity
      scale = clamp(Math.min(byWidth, byHeight), 1, maxScale)
      dx = (.5 - cx / iw) * fitted * scale
      dy = (.5 - cy / ih) * fitted * scale / aspect
    }
    const width = fitted * scale, height = width / aspect
    const xLimit = Math.max(0, (width - w) / 2)
    const yLimit = Math.max(0, (height - h) / 2)
    dx = clamp(dx, -xLimit, xLimit)
    dy = clamp(dy, -yLimit, yLimit)
    const x = (w - width) / 2 + dx, y = (h - height) / 2 + dy
    bitmap.style.width = width + 'px'
    bitmap.style.height = height + 'px'
    bitmap.style.transform = 'translate(' + x + 'px,' + y + 'px)'
    field.classList.toggle('fo-magnified', scale > 1)
    minus.disabled = scale <= 1
    plus.disabled = scale >= maxScale
    const label = scale === 1 ? '适屏' : Math.round(scale * 100) + '%'
    if (fit.textContent !== label) fit.textContent = label
    if (!compare) return
    guide.hidden = !angle.measures?.[activeView - 1]
    field.classList.toggle('fo-local', activeView > 0)
    if (!guide.hidden) guide.style.top = (y + views[activeView][2] / angle.size[1] * height) + 'px'
    left = Math.max(x, 0)
    span = Math.min(w, width)
    rule.style.top = Math.max(0, y) + 'px'
    rule.style.height = Math.min(h, height) + 'px'
    layout = {w, x, width}
    wipe()
  }

  function wipe() {
    const {w, x, width} = layout
    const pos = left + span * slider.valueAsNumber / 100
    dividerX = pos
    const detail = isTileDetail()
    tags[0].hidden = !rule.hidden && !blend && pos < (!detail && tile?.observed ? 118 : 65)
    tags[1].hidden = rule.hidden || !blend && w - pos < (!detail && tile?.count ? 105 : 65)
    layer.style.clipPath = blend ? 'none' : 'inset(0 0 0 ' + (pos - x) + 'px)'
    if (ticks) ticks.style.clipPath = blend || rule.hidden ? 'none' : 'inset(0 ' + (width-pos+x) + 'px 0 0)'
    if (modelTicks) {
      modelTicks.style.clipPath = layer.style.clipPath
      const hidden=ticks.hasAttribute('hidden')
      modelTicks.toggleAttribute('hidden',blend || hidden || rule.hidden)
      if (!hidden) {
        const split=(pos-x)*tile.size[0]/width
        for (const label of labels) {
          const dist=(label.x-split)*(label.side?1:-1)
          const clip=!(blend||rule.hidden) && dist<label.half
          if (clip!==label.el.hasAttribute('visibility')) {
            if (clip) label.el.setAttribute('visibility','hidden')
            else label.el.removeAttribute('visibility')
          }
        }
      }
    }
    layer.style.opacity = blend ? slider.valueAsNumber / 100 : 1
    rule.style.transform = 'translateX(' + (pos - 1) + 'px)'
    const value = slider.value + '%'
    if (output.value !== value) output.value = value
  }

  async function decode(img, url) {
    img.decoding = 'async'
    if (!img.decode) return new Promise(resolve => {
      img.onload = () => resolve(true)
      img.onerror = () => resolve(false)
      img.src = url
    })
    img.src = url
    try {
      await img.decode()
      return true
    } catch {
      return img.complete && !!img.naturalWidth
    }
  }
  async function load(file, title) {
    // Decode the new page off-screen. Rapid turns may finish out of order.
    const next = photos ? new Image() : main
    requested = next
    next.className = 'fo-photo'
    next.draggable = false
    next.alt = compare ? '佛宫寺释迦塔' + angle.title + (south ? '正射影像' : '实景') : title
    status.textContent = '正在载入…'
    field.style.visibility = ready ? 'visible' : 'hidden'
    const real = decode(next, plateURL(file))
    const model = layer && decode(layer, plateURL(fileFor('model')))
    const loaded = await real
    if (signal.signal.aborted || next !== requested) return
    if (photos) {
      main.replaceWith(next)
      main = next
    }
    ready = loaded
    if (layer) {
      field.parentElement.classList.toggle('fo-wide', main.naturalWidth > main.naturalHeight * 1.2)
      layer.style.visibility = 'hidden'
      rule.hidden = true
    }
    field.style.visibility = loaded ? 'visible' : 'hidden'
    if (previous) {
      previous.remove()
      previous = null
    }
    if (!loaded) {
      status.textContent = '图像未能载入'
      return
    }
    render()
    if (!layer) {
      status.textContent = ''
      return
    }
    const paired = await model
    if (signal.signal.aborted) return
    // Don't silently stretch a mismatched export onto the reference photo.
    const mismatch = paired && Math.abs(
      layer.naturalWidth / layer.naturalHeight / (main.naturalWidth / main.naturalHeight) - 1
    ) > .002
    status.textContent = !paired ? '图像未能载入' : mismatch ? '两图比例不同，暂不叠合' : ''
    if (paired && !mismatch) {
      layer.style.visibility = 'visible'
      rule.hidden = false
      if (layout) wipe()
    }
  }
  function show(i) {
    page = (i + pages.length) % pages.length
    const [file, title, caption, credit] = pages[page]
    scale = 1
    dx = dy = 0
    if (photos && requested === main && ready && main.getAttribute('src') === plateURL(file)) {
      render()
      return
    }
    load(file, title)
    $('.fo-count').textContent = compare ? (tile ? '瓦口' : frame ? '梁柱' : floor ? '檐下' : '塔身') : pages.length === 1 ? '测绘图' : padded(page + 1) + ' / ' + padded(pages.length)
    $('h3').textContent = title
    $('.fo-caption').textContent = caption
    $('.fo-credit').innerHTML = credit || (compare ? '' : '佛宫寺释迦塔 · 模型渲染')
    if (brackets.length || terminals.includes(angle?.id) || angle?.view || angle?.infillView || angle?.jambView || headView || tile?.face==='nw') $('.fo-credit').insertAdjacentHTML('beforeend',' <a class="fo-to-view">三维近观 →</a>')
    $('.fo-replay')?.remove()
    const light=compare && photoSun(angle.id)
    if(light){
      const key='sun/'+angle.id
      const credits=$('.fo-credit')
      const elevation=light.altitude.toFixed(1)+'°'
      if(Object.hasOwn(porchLightViews,key)){
        const replay=document.createElement('a')
        replay.className='fo-replay'
        replay.href='#'+key
        replay.textContent=`光位 ${light.time} ↗`
        const slope=angle.id==='roofseat'?'五层南坡':'副阶屋面'
        replay.title=`${light.date} 北京时间 ${light.time}，太阳高度 ${elevation}。打开三维${slope}，在日照面板调整时间`
        replay.setAttribute('aria-label',replay.title)
        $('.fo-count').after(replay)
      }else{
        credits.append(` · ${light.time} 日照模拟，太阳高度 ${elevation}`)
      }
    }
    if (compare) describe()
    choices.forEach((btn, n) => btn.setAttribute('aria-pressed', n === page))
  }

  function markView(i) {
    if (views[activeView]?.[6] || views[i]?.[6]) onCamera?.(angle.id,views[i]?.[6])
    activeView = i
    presets.forEach((btn, n) => btn.setAttribute('aria-pressed', n === i))
    if (south) cameras.querySelector('[data-camera=eaves]').title = angle.measures?.[i - 1]
      ? '查看' + views[i][0] + '檐下近照' : '檐下近照，按楼层切换'
    describe()
  }
  function isTileDetail() {
    const part=views[activeView]?.[6]
    return tile && part && !['left-end','row','right-end'].includes(part)
  }
  function describe() {
    const spot = views[activeView]
    const level = activeView - 1
    const values = angle.measures?.[level]
    const ridge=spot?.[6]==='ridge'
    const corner=spot?.[6]==='right-end'&&hipStudies[angle.id]
    const bracket=brackets.find(([, [,part]])=>part===spot?.[6]&&(part||!activeView))
    const dest=bracket?bracket[0]:corner?corner.key:ridge?ridgeViews[tile.level]:
      spot?.[6]==='bell'?'bell-four':
      spot?.[6]==='terminal'?terminalKey(terminals.indexOf(angle.id)):
      spot?.[6]==='recess'?'seat-south':
      spot?.[6]==='jambs'?angle.jambView:
      spot?.[6]==='casement'?headView:
      spot?.[6]==='infill'?angle.infillView:
      angle.id==='e5'&&spot?.[6]==='soffit'?'tier5':
      angle.id==='porch'&&spot?.[6]==='shoulder'?'shoulder':
      angle.id==='so3'&&spot?.[6]==='apron'?'courses':
      angle.id==='roofseat'&&spot?.[6]==='bay'?'channel':
      angle.id==='roofseat'&&spot?.[6]==='spire'?'lotus':angle.view
    const link=$('.fo-to-view')
    if (link) {
      link.hidden=!dest
      if (dest) link.href='#'+dest
      else link.removeAttribute('href')
    }
    if (tile) {
      const detail = isTileDetail()
      $('.fo-count').textContent=detail ? tile.title : '瓦口'
      tags[0].textContent=!detail&&tile.observed ? '实景约 '+tile.observed+' 枚' : '实景'
      tags[1].textContent=!detail&&tile.count ? '模型 '+tile.count+' 枚' : '模型'
      if (ticks) {
        const mark=$('.fo-mark')
        mark.hidden=detail
        ticks.toggleAttribute('hidden',detail||mark.getAttribute('aria-pressed')!=='true')
      }
    }
    $('h3').textContent = activeView > 0 ? spot[0] + (values ? '檐口' : '') : angle.title
    const metres = n => (Math.round(n * 100) / 100).toFixed(2)
    $('.fo-caption').textContent = values
      ? `模型本面推排普通瓦当 ${tile?.count??tileRows.ordinaryPerFace[level]} 枚，外径约 ${tileRows.diameterMm[level] / 10} 厘米，角瓦另计。出挑 ${metres(values[0])} 米，翼角起翘 ${metres(values[1])} 米。均据影像推估。`
      : spot?.[5] || angle.caption
    if (tile?.impressions && ticks && !ticks.hasAttribute('hidden')) {
      const real=tile.impressions[0],seen=real.replaceAll('?','').length
      const shift=tile.count===tile.observed?'':'两边各自编号。'
      $('.fo-caption').textContent=`◆ 回折　○ 盘曲　无标记处待辨。近照可辨 ${seen} 枚，从${tile.spots[0][0]}数起。${shift}`
    }
  }
  function zoom(value, point = {x: 0, y: 0}, move = point) {
    const k = clamp(value, 1, maxScale)
    if (compare && activeView !== (k === 1 ? 0 : -1)) markView(k === 1 ? 0 : -1)
    dx = move.x + (dx - point.x) * k / scale
    dy = move.y + (dy - point.y) * k / scale
    scale = k
    schedule(true)
  }
  const local = e => {
    const box = field.getBoundingClientRect()
    return {x: e.clientX - box.left - box.width / 2, y: e.clientY - box.top - box.height / 2}
  }
  function divider(point) {
    if (!layout) return
    slider.value = Math.round(100 * (point.x + layout.w / 2 - left) / Math.max(1, span))
    schedule()
  }
  function gesture() {
    const [a,b] = pointers.values()
    return {x:(a.x+b.x)/2, y:(a.y+b.y)/2, distance:Math.max(1, Math.hypot(a.x-b.x, a.y-b.y))}
  }
  on(field, 'pointerdown', e => {
    if (e.button !== 0 || pointers.size >= 2 || e.target.closest('button')) return
    field.setPointerCapture(e.pointerId)
    const p = local(e)
    pointers.set(e.pointerId, p)
    start = p
    if (pointers.size === 2) {
      action = 'pinch'
    } else if (compare && layout && !rule.hidden && !blend && (scale === 1 || Math.abs(p.x + layout.w / 2 - dividerX) < 24)) {
      action = 'divide'
      divider(p)
    } else {
      action = 'pan'
    }
  })
  on(field, 'pointermove', e => {
    if (!pointers.has(e.pointerId)) return
    const p = local(e)
    const before = pointers.size === 2 ? gesture() : pointers.get(e.pointerId)
    pointers.set(e.pointerId, p)
    if (pointers.size === 2) {
      const after = gesture()
      zoom(scale * after.distance / before.distance, before, after)
    } else if (action === 'divide') divider(p)
    else if (scale > 1) zoom(scale, before, p)
  })
  const end = e => {
    if (!pointers.delete(e.pointerId)) return
    if (action === 'pan' && start && e.type === 'pointerup' && scale === 1 && !compare) {
      const p = local(e)
      const distance = p.x - start.x
      if (Math.abs(distance) > Math.max(50, 1.5 * Math.abs(p.y - start.y))) show(page - Math.sign(distance))
      else if (Math.hypot(distance, p.y - start.y) < 5) zoom(2, p)
    }
    start = null
    action = 'pan'
  }
  for (const event of ['pointerup','pointercancel','lostpointercapture']) on(field, event, end)
  on(field, 'wheel', e => {
    if (e.ctrlKey || e.deltaY) {
      e.preventDefault()
      zoom(scale * Math.exp(-clamp(e.deltaY * (e.deltaMode ? 16 : 1), -200, 200) / 520), local(e))
    }
  }, {passive:false})
  on(minus, 'click', () => zoom(scale / 1.5))
  on(plus, 'click', () => zoom(scale * 1.5))
  on(fit, 'click', () => zoom(1))
  on(modal, 'keydown', e => {
    if (e.key === 'Escape' || e.ctrlKey || e.altKey || e.metaKey) return
    e.stopPropagation()
    if (e.target === slider) return
    if (e.key === '+' || e.key === '=') zoom(scale * 1.5)
    else if (e.key === '-') zoom(scale / 1.5)
    else if (e.key === '0') zoom(1)
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const dir = e.key === 'ArrowRight' ? 1 : -1
      if (group && e.target.closest('.fo-floors')) {
        const next = (group.indexOf(current) + dir + group.length) % group.length
        switchCamera(group[next].id, '.fo-floors')
      } else if (directions.length && e.target.closest('.fo-directions')) {
        const next = (directions.indexOf(angle) + dir + directions.length) % directions.length
        switchCamera(directions[next].id, '.fo-directions')
      } else if (compare) { slider.value = slider.valueAsNumber + 2 * dir; schedule() }
      else show(page + dir)
    } else return
    e.preventDefault()
  })
  if (compare) {
    if (!south) $('.fo-views').style.setProperty('--spot-count', views.length > 4 && !directions.length ? Math.ceil(views.length / 2) : views.length)
    for (const btn of root.querySelectorAll('.fo-floors button')) {
      on(btn,'click', () => {
        if (btn.dataset.camera !== current.id) switchCamera(btn.dataset.camera, '.fo-floors')
      })
    }
    for (const btn of root.querySelectorAll('.fo-directions button')) {
      on(btn,'click', () => switchCamera(btn.dataset.camera, '.fo-directions'))
    }
    presets.forEach((btn,i) => on(btn,'click', () => {
      markView(i)
      scale = 1
      dx = dy = 0
      render()
    }))
    on(slider, 'input', () => schedule())
    function setMode(i) {
      blend = i === 1
      slider.value = positions[i]
      field.classList.toggle('fo-blend', blend)
      const label = blend ? '模型不透明度' : '分界位置'
      $('.fo-range span').textContent = label
      slider.setAttribute('aria-label',label)
      modes.forEach((b,n) => b.setAttribute('aria-pressed', n === i))
      render()
    }
    modes.forEach((btn,i) => on(btn,'click', () => {
      savePosition()
      setMode(i)
    }))
    if (ticks) {
      const mark = $('.fo-mark')
      if (state.counting) {
        ticks.removeAttribute('hidden')
        mark.setAttribute('aria-pressed',true)
      }
      on(mark,'click', () => {
        const enabled = ticks.hasAttribute('hidden')
        ticks.toggleAttribute('hidden',!enabled)
        mark.setAttribute('aria-pressed',enabled)
        describe()
        render()
      })
    }
    setMode(Number(blend))
  }
  if (photos) {
    on($('.fo-prev'),'click', () => show(page - 1))
    on($('.fo-next'),'click', () => show(page + 1))
  }
  choices.forEach((btn,n) => on(btn,'click', () => show(n)))
  const observer = new ResizeObserver(render)
  observer.observe(field)
  dispose = () => {
    observer.disconnect()
    cancelAnimationFrame(animation)
    for (const img of [requested, layer]) {
      if (img && !img.complete) img.removeAttribute('src')
    }
    signal.abort()
    pointers.clear()
    cameras?.remove()
    root.remove()
    dispose = null
  }
  on(modal,'close', () => { if (!modal.open) dispose?.() })
  show(0)
  const initialSpot = state.spot || angle?.initialSpot
  if (compare && initialSpot) {
    const n = views.findIndex(view => view[6] === initialSpot)
    if (n > 0) { markView(n); render() }
  }
}
