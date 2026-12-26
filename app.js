const html = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const zh = () => html.lang.startsWith('zh')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const T = ([ja, z]) => `<span class="ja">${esc(ja)}</span><span class="zh">${esc(z)}</span>`

/* ── 作品模板：卡片 ── */
$('.grid').innerHTML = WORKS.map((w) => `
  <a class="card" href="#${w.id}">
    <div class="shot"><img src="${w.cover}" alt=""><video muted loop playsinline preload="none" src="${w.clip}"></video></div>
    <div class="meta"><h3>${T(w.title)}</h3><p>${T(w.catch)}</p><svg class="go" viewBox="0 0 30 30" aria-hidden="true"><path d="M2 15h24M16 4l11 11-11 11"/></svg></div>
  </a>`).join('')
for (const c of $$('.card')) {
  const v = $('video', c)
  const on = () => { if (!calm) v.play().then(() => v.classList.add('on')).catch(() => {}) }, off = () => { v.pause(); v.classList.remove('on') }
  c.addEventListener('pointerenter', on); c.addEventListener('focus', on); c.addEventListener('pointerleave', off); c.addEventListener('blur', off)
}
/* ── 作品模板：详情页 ── */
const detail = (w) => `
  <div class="lead">
    <div class="shot"><img src="${w.cover}" alt=""><video muted loop playsinline ${calm ? 'controls' : 'autoplay'} src="${w.clip}" style="opacity:1"></video></div>
    <div><p class="genre">${T(w.genre)}</p><h1 tabindex="-1">${T(w.title)}</h1><p class="catch">${T(w.catch)}</p>
      <dl>${w.facts.map(([k, v]) => `<div><dt>${T(k)}</dt><dd>${T(v)}</dd></div>`).join('')}</dl>
      <a class="cel play" href="${w.play}" target="_blank" rel="noopener"><span>${T(['ブラウザで遊ぶ', '在浏览器里玩'])}</span></a></div>
  </div>
  <h2 class="tab">${T(['設計のポイント', '设计要点'])}</h2>
  ${w.points.map((p) => `<section class="point"><div class="shot"><img src="${p.img}" alt="" loading="lazy"></div><div><h3>${T(p.h)}</h3><p>${T(p.p)}</p></div></section>`).join('')}
  <button type="button" class="cel again"><i></i><span>${T(['作品一覧へ戻る', '返回作品列表'])}</span></button>`

/* ── 切换页面 ── */
const find = () => WORKS.find((w) => '#' + w.id === location.hash)
let now = null, aim = null, scrollHome = 0
function title() { document.title = (now ? now.title[zh() ? 1 : 0] + '｜' : '') + (zh() ? '彭博' : '彭 博') + (now ? '' : zh() ? '｜作品集' : '｜ポートフォリオ') }
function draw(w) {
  $('#home').hidden = !!w; $('#detail').hidden = !w; $('.back').hidden = !w; html.classList.toggle('detail', !!w)
  if (w) $('#detail').innerHTML = detail(w); else $('#detail').innerHTML = ''
  now = w; title()
  scrollTo(0, w ? 0 : scrollHome)
}
const cardOf = (w) => w && $(`.card[href="#${w.id}"]`)
function go() {
  const w = find() || null, was = now
  if (w === aim) return // 后退会同时触发两个事件，只切一次
  aim = w
  if (w === was) return
  if (!was) scrollHome = scrollY
  const settle = () => (w ? $('#detail h1') : cardOf(was))?.focus({ preventScroll: true })
  if (calm || !document.startViewTransition) { draw(w); settle(); return }
  const edge = document.createElement('div'); edge.className = 'edge'
  html.classList.toggle('rev', !w)
  const from = was ? $('#detail .lead .shot') : $('.shot', cardOf(w))
  from.style.viewTransitionName = 'cover'
  const t = document.startViewTransition(() => {
    from.style.viewTransitionName = ''
    draw(w); document.body.append(edge)
    const to = w ? $('#detail .lead .shot') : $('.shot', cardOf(was))
    to.style.viewTransitionName = 'cover'
    t.ready.catch(() => {}); t.finished.finally(() => { to.style.viewTransitionName = ''; edge.remove(); html.classList.remove('rev'); settle() })
  })
}
addEventListener('hashchange', go)
history.scrollRestoration = 'manual'
const back = () => { if (now) { if (history.state === 'in') history.back(); else location.hash = '' } }
document.addEventListener('click', (e) => {
  if (e.target.closest('.back, .again')) back()
  const c = e.target.closest('.card'); if (c && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); history.pushState('in', '', c.getAttribute('href')); go() }
  const b = e.target.closest('.brand'); if (b) { e.preventDefault(); scrollHome = 0; if (now) location.hash = ''; else scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }) }
})
addEventListener('popstate', go)
addEventListener('keydown', (e) => { if (e.key === 'Escape') back() })

/* ── 语言 ── */
function lang(l) { html.lang = l; $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === l)); title() }
$$('.lang button').forEach((b) => b.addEventListener('click', () => { lang(b.dataset.lang); try { localStorage.setItem('lang', b.dataset.lang) } catch {} }))
lang(zh() ? 'zh-CN' : 'ja')

/* ── 主色块明暗交界处的网点：越靠亮面越小 ── */
const tone = $('.tone')
function dots() {
  const p = $('.plane'), w = p.clientWidth, h = p.clientHeight, small = innerWidth <= 820, g = small ? 11 : 15
  if (!w) return
  let s = ''
  const lean = Math.tan((25 * Math.PI) / 180)
  for (let y = 0, r = 0; y < h + g; y += g * .866, r++) for (let k = 0; k < 9; k++) {
    const edge = w * (small ? .8 : .77) - (y - h / 2) * lean * .9
    s += `<circle cx="${(edge - k * g + (r % 2) * g / 2).toFixed(1)}" cy="${y.toFixed(1)}" r="${(g * .5 * (1 - k / 9)).toFixed(2)}"/>`
  }
  const x = (y) => (w * (small ? .8 : .77) - (y - h / 2) * lean * .9).toFixed(1)
  tone.innerHTML = `<g><path d="M${x(-20)} -20L${w * 1.5} -20V${h + 20}H${x(h + 20)}z"/>${s}</g>`
}
new ResizeObserver(dots).observe($('.plane'))

/* ── 一束光：整页的影子和名字的明暗跟着鼠标转 ── */
const S = { x: .7, y: .75 }, G = { x: .7, y: .75 }
let raf = 0
const step = () => {
  S.x += (G.x - S.x) * .09; S.y += (G.y - S.y) * .09
  html.style.setProperty('--sx', S.x.toFixed(3)); html.style.setProperty('--sy', S.y.toFixed(3))
  raf = Math.hypot(G.x - S.x, G.y - S.y) > .004 ? requestAnimationFrame(step) : 0
}
const light = (x, y) => { G.x = x; G.y = y; if (!raf) raf = requestAnimationFrame(step) }
if (!calm) {
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') light((.5 - e.clientX / innerWidth) * 1.9, Math.max(.4, 1.05 - (e.clientY / innerHeight) * .7)) })
  S.x = -1.1; S.y = .5; light(.7, .75) // 进场时光从右边扫到左边
}
aim = find() || null; if (aim) draw(aim)
