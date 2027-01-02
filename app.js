const html = document.documentElement, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const zh = () => html.lang.startsWith('zh')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const T = ([ja, z]) => `<span class="ja">${esc(ja)}</span><span class="zh">${esc(z)}</span>`
const ORN = $('.name svg').outerHTML

/* ── 作品模板：卡片 ── */
$('.grid').innerHTML = WORKS.map((w) => `
  <a class="card panel" href="#${w.id}">
    <div class="shot"><img src="${w.cover}" alt=""><video muted loop playsinline preload="none" src="${w.clip}"></video></div>
    <div class="meta"><h3 class="grad">${T(w.title)}</h3><p>${T(w.catch)}</p><span class="hex">${T(['詳しく見る', '查看详情'])}</span></div>
  </a>`).join('')
for (const c of $$('.card')) {
  const v = $('video', c)
  const on = () => { if (!calm) v.play().then(() => v.classList.add('on')).catch(() => {}) }, off = () => { v.pause(); v.classList.remove('on') }
  c.addEventListener('pointerenter', on); c.addEventListener('focus', on); c.addEventListener('pointerleave', off); c.addEventListener('blur', off)
}
/* ── 作品模板：详情页 ── */
const playButtons = (w) => {
  const list = w.links?.length ? w.links : w.play ? [{ url: w.play, label: ['ブラウザで遊ぶ', '在线试玩'], primary: true }] : []
  return `<div class="plays">${list.map((l, i) => `<a class="hex ${l.primary ?? i === 0 ? 'red play' : 'play-sub'}" href="${l.url}" target="_blank" rel="noopener noreferrer">${T(l.label)}</a>`).join('')}</div>`
}
const detail = (w) => `
  <div class="lead">
    <div class="fr panel"><div class="shot"><img src="${w.cover}" alt=""><video muted loop playsinline ${calm ? 'controls' : 'autoplay'} src="${w.clip}" style="opacity:1"></video></div></div>
    <div class="say panel"><p class="genre">${T(w.genre)}</p><h1 tabindex="-1" class="grad">${T(w.title)}</h1><p class="catch">${T(w.catch)}</p>
      <dl>${w.facts.map(([k, v]) => `<div><dt>${T(k)}</dt><dd>${T(v)}</dd></div>`).join('')}</dl>
      ${playButtons(w)}</div>
  </div>
  <div class="head"><div class="orn">${ORN}<h2 class="grad">${T(['設計のポイント', '设计要点'])}</h2>${ORN}</div></div>
  ${w.points.map((p) => `<section class="point"><div class="fr panel"><div class="shot"><img src="${p.img}" alt="" loading="lazy"></div></div><div class="say panel"><h3>${T(p.h)}</h3><p>${T(p.p)}</p></div></section>`).join('')}
  ${w.credit ? `<p class="credit">${T(w.credit)}</p>` : ''}
  <button type="button" class="hex lit again"><i></i>${T(['作品一覧へ戻る', '返回作品列表'])}</button>`

/* ── 背景：滚动时从首屏那一幕换到作品那一幕，看不见的不播 ── */
const S = { hero: $('.s-hero'), works: $('.s-works'), detail: $('.s-detail') }
const tall = matchMedia('(max-aspect-ratio: 9/10)')
const source = () => { $('video', S.hero).src = `assets/bg-hero${tall.matches ? '-m' : ''}.mp4` }
if (!calm) { source(); tall.addEventListener('change', () => { source(); scene() }) }
function scene() {
  const h = $('.hero').offsetHeight, p = now ? 1 : Math.min(1, Math.max(0, (scrollY - h * .2) / (h * .5)))
  const v = { hero: now ? 0 : 1 - Math.min(1, p * 1.5), works: now ? 0 : Math.max(0, p * 1.6 - .6), detail: now ? 1 : 0 }
  for (const k in v) {
    S[k].style.opacity = v[k]
    const m = $('video', S[k]); if (!m || calm) continue
    if (v[k] > 0 && !document.hidden) { if (m.paused) m.play().catch(() => {}) } else if (!m.paused) m.pause()
  }
}

/* ── 切换页面 ── */
const find = () => WORKS.find((w) => '#' + w.id === location.hash)
let now = null, aim = null, scrollHome = 0
function title() { document.title = (now ? now.title[zh() ? 1 : 0] + '｜' : '') + (zh() ? '彭博' : '彭 博') + (now ? '' : zh() ? '｜作品集' : '｜ポートフォリオ') }
function draw(w) {
  if (w) html.classList.add('detail-loaded')
  $('#home').hidden = !!w; $('#detail').hidden = !w; $('.back').hidden = !w; html.classList.toggle('detail', !!w)
  $('#detail').innerHTML = w ? detail(w) : ''
  now = w; title()
  scrollTo(0, w ? 0 : scrollHome ?? $('#works').offsetTop); scene(); if (w) reveal($$('#detail .head, .point, .again'))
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
  const from = was ? $('#detail .lead .shot') : $('.shot', cardOf(w))
  from.style.viewTransitionName = 'cover'
  const t = document.startViewTransition(() => {
    from.style.viewTransitionName = ''
    draw(w)
    const to = w ? $('#detail .lead .shot') : $('.shot', cardOf(was))
    to.style.viewTransitionName = 'cover'
    t.ready.catch(() => {}); t.finished.finally(() => { to.style.viewTransitionName = ''; settle() })
  })
}
addEventListener('hashchange', go)
history.scrollRestoration = 'manual'
const back = () => { if (now) { if (history.state === 'in') history.back(); else location.hash = '' } }
document.addEventListener('click', (e) => {
  if (e.target.closest('.back, .again')) back()
  const c = e.target.closest('.card'); if (c && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); history.pushState('in', '', c.getAttribute('href')); go() }
  if (e.target.closest('.down')) { e.preventDefault(); $('#works').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }) }
  const m = e.target.closest('.mail'); if (m) navigator.clipboard?.writeText($('b', m).textContent).then(() => { const s = $('small', m), o = s.innerHTML; if (s.dataset.on) return; s.dataset.on = 1; s.innerHTML = T(['アドレスをコピーしました', '邮箱地址已复制']); setTimeout(() => { s.innerHTML = o; delete s.dataset.on }, 2200) }).catch(() => {})
  const b = e.target.closest('.brand'); if (b) { e.preventDefault(); scrollHome = 0; if (now) location.hash = ''; else scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }) }
})
addEventListener('popstate', go)
addEventListener('keydown', (e) => { if (e.key === 'Escape') back() })
addEventListener('scroll', scene, { passive: true }); addEventListener('resize', scene); document.addEventListener('visibilitychange', scene)

/* ── 语言 ── */
function lang(l, sync) {
  html.lang = l; $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === l)); title()
  if (sync) {
    const u = new URL(location.href)
    if (l.startsWith('zh')) u.searchParams.set('lang', 'zh'); else u.searchParams.delete('lang')
    history.replaceState(history.state, '', u.pathname + u.search + u.hash)
  }
}
$$('.lang button').forEach((b) => b.addEventListener('click', () => { lang(b.dataset.lang, true); try { localStorage.setItem('lang', b.dataset.lang) } catch {} }))
lang(zh() ? 'zh-CN' : 'ja')

/* ── 滚到了才浮上来 ── */
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { seen.unobserve(e.target); e.target.classList.add('come'); e.target.classList.remove('wait'); setTimeout(() => e.target.classList.remove('come'), 950) } }), { rootMargin: '0px 0px -8%' })
function reveal(els) { if (!calm) for (const e of els) { e.classList.add('wait'); seen.observe(e) } }

/* ── 飘过的花瓣，鼠标带一点风，背景跟着轻轻移 ── */
if (!calm) {
  const cv = $('.drift'), g = cv.getContext('2d'), P = [], stage = S.hero.parentNode
  let W, H, wind = 0, px = 0, mx = 0, my = 0, tx = 0, ty = 0, lmx = '', lmy = '', last = 0, raf = 0
  const size = () => { const d = Math.min(2, devicePixelRatio); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); P.length = Math.min(P.length, count()) ; while (P.length < count()) P.push(seed({}, true)) }
  const count = () => Math.round(Math.min(34, 10 + W / 60))
  const seed = (p, any) => Object.assign(p, { x: Math.random() * W * 1.2 - W * .1, y: any ? Math.random() * H : -12, z: .45 + Math.random() * .75, a: Math.random() * 6.3, s: .5 + Math.random(), c: Math.random() < .8 ? '#f6f7f2' : '#cfe6b4' })
  size(); addEventListener('resize', size)
  addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; wind += Math.max(-1, Math.min(1, (e.clientX - px) / 60)) * .35; px = e.clientX; tx = e.clientX / W * 2 - 1; ty = e.clientY / H * 2 - 1 })
  const tick = (t) => {
    raf = 0
    if (document.hidden) return
    const dt = last ? Math.min(.05, (t - last) / 1000) : .016; last = t
    wind *= .97; mx += (tx - mx) * .05; my += (ty - my) * .05
    const sx = mx.toFixed(3), sy = my.toFixed(3)
    if (sx !== lmx) { stage.style.setProperty('--mx', sx); lmx = sx }
    if (sy !== lmy) { stage.style.setProperty('--my', sy); lmy = sy }
    g.clearRect(0, 0, W, H)
    for (const p of P) {
      p.a += dt * p.s * 1.6; p.x += dt * p.z * (-26 + Math.sin(p.a) * 22 + wind * 160); p.y += dt * p.z * (30 + Math.cos(p.a * .7) * 10)
      if (p.y > H + 14 || p.x < -W * .12 || p.x > W * 1.12) seed(p, p.y <= H + 14 && Math.random() < .5)
      g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.scale(1, .35 + .65 * Math.abs(Math.sin(p.a * 1.3))); g.globalAlpha = .35 + p.z * .45; g.fillStyle = p.c
      g.beginPath(); g.ellipse(0, 0, 4.4 * p.z, 2.1 * p.z, 0, 0, 6.3); g.fill(); g.restore()
    }
    raf = requestAnimationFrame(tick)
  }
  const syncRaf = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; last = 0 } else if (!raf) { last = 0; raf = requestAnimationFrame(tick) } }
  document.addEventListener('visibilitychange', syncRaf)
  syncRaf()
}
aim = find() || null; if (aim) { scrollHome = null; draw(aim) } else scene() // 直接打开详情链接的，返回时落在作品列表
reveal($$('.works .head, .card'))
