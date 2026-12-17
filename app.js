{
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- content ---------- */
const virgoWork = [
  { k: 'Client website', t: 'Woodward Birmingham Financial Group', d: 'A website for a commercial mortgage banking firm.', u: 'https://virgo-digital.com/work/wbfg' },
  { k: 'Client web app', t: 'MeetingsCount', d: 'Verifiable attendance with geofenced check-ins.', u: 'https://virgo-digital.com/work/meetingscount' },
  { k: 'Web and iOS app · in development', t: 'The Capitol Digest', d: 'A nonpartisan legislation reader that explains bills at four reading levels and draws roll calls as seat maps.', u: 'https://virgo-digital.com/work/capitol-digest' },
  { k: 'iOS app · in development', t: 'Cooklook', d: 'Recipes kept in cookbooks you design, and cooking up to four dishes at once.', u: 'https://virgo-digital.com/work/cooklook' },
  { k: 'iOS app', t: 'Canon', d: 'Rank albums, films, books, and more on a 0 to 10 scale through quick comparisons.', u: 'https://virgo-digital.com/work/canon' },
  { k: 'iOS app', t: 'Backtrack', d: 'Turns your Spotify history into daily games and a listening library, with your data kept on your phone.', u: 'https://virgo-digital.com/work/backtrack' }
];

const intents = [['Songs', 92], ['Lyrics', 70], ['Tours', 54], ['Tickets', 47], ['Merch', 28], ['Interviews', 20]];

const jobs = [
  { t: 'Shinola', r: 'Sales Associate', d: 'Ann Arbor, MI · Fall 2026', p: 'Detroit-built watches and leather goods. Repair intake, clienteling follow ups, visual merchandising, and weekly counts.', s: '$300 to $3,000', sl: 'price range advised' },
  { t: 'John Hyatt', r: 'Client Experience Manager and Stylist', d: 'Summit, NJ · Summer 2026', p: 'Premium menswear styling across 5 brands. Built 15+ repeat clients and led the floor on 3 peak weekends.', s: '~$1.6K', sl: 'in sales per shift' },
  { t: 'Bivouac', r: 'Sales Associate', d: 'Ann Arbor, MI · Oct 2025 to Feb 2026', p: 'Outdoor and lifestyle retail on State Street.' },
  { t: 'Franklin Hills Country Club', r: 'Greenskeeper', d: 'Franklin, MI · Summer 2025', p: 'Course setup across 400+ acres for 5+ tournaments, on a 30 person crew.', s: '400+', sl: 'acres' },
  { t: 'Alo Yoga', r: 'Sales Associate', d: 'Troy, MI · Dec 2024 to Jan 2025', p: 'Helped open a 4,000 sq ft store: about 200 SKUs, stockroom flow, and onboarding 5 associates.', s: '200 to 300%', sl: 'over holiday goal' },
  { t: 'Oakland Hills Country Club', r: 'Honor Caddie and Caddie Captain', d: 'Bloomfield Hills, MI · 2022 to 2025', p: 'Recurring service for 20 to 30+ members and tournament operations for events with 1,000+ participants.', s: '1,000+', sl: 'participant events' }
];

const projects = [
  { t: 'Music listening analytics', d: 'An ML pipeline over 332K+ of my own Spotify streaming records: LLM-assisted cleaning, behavioral classification, genre clustering, mood inference, and a dashboard.', g: 'Python · pandas · clustering · LLMs' },
  { t: "The Listener's Market", d: 'A music industry pipeline that finds artist audience communities from Chartmetric exports, Spotify data, and search and social signals. Grew out of my Island Records work.', g: 'Python · Chartmetric · graph clustering' },
  { t: 'collegian.io', d: 'A daily speed trivia game: an athlete appears, you type the college they played for.', g: 'Next.js · daily seeded puzzle' },
  { t: 'IPO first day return classifier', d: 'Scraped 500+ equities and trained a random forest to predict first day IPO returns, reaching an AUC of 0.752.', g: 'Python · scikit-learn' },
  { t: 'Michigan opioid epidemic analysis', d: 'County level analysis of all 83 Michigan counties from 2005 to 2023 using MDHHS and MI-SUDDR data.', g: 'Python · public health data' },
  { t: 'Dark patterns in digital gambling', d: 'A research paper on algorithmic profiling and dark pattern UX in online gambling products.', g: 'Research · UX' }
];

const skills = {
  'Data and ML': ['Python', 'pandas', 'NumPy', 'scikit-learn', 'PyTrends', 'SQL', 'Jupyter', 'PyTorch', 'Clustering', 'Time series', 'Feature engineering'],
  'Music data': ['Luminate', 'Chartmetric', 'Spotify charts', 'Google Trends', 'Web scraping', 'Apify'],
  'Product and dev': ['Swift and iOS', 'HTML', 'CSS', 'JavaScript', 'WordPress', 'DNS and SSL', 'Figma', 'GitHub', 'Prototyping', 'Accessibility'],
  'Design': ['After Effects', 'Illustrator', 'Premiere', 'Photoshop', 'InDesign'],
  'Finance': ['DCF and comps', 'CRE underwriting', 'Stock pitching', 'Excel']
};

/* ---------- render ---------- */
$('#virgoWork').innerHTML = virgoWork.map(w => `
  <a class="card reveal" href="${esc(w.u)}" target="_blank" rel="noopener">
    <span class="k">${esc(w.k)}</span><h5>${esc(w.t)}</h5><p>${esc(w.d)}</p>
    <span class="go">View case study <i>→</i></span>
  </a>`).join('');

$('#bars').innerHTML = intents.map(([n, v], i) =>
  `<div class="bar"><span>${n}</span><i style="width:${v}%;transition-delay:${i * .08}s"></i></div>`).join('');

$('#jobs').innerHTML = jobs.map(j => `
  <div class="job reveal">
    <h4>${esc(j.t)}</h4><span class="r">${esc(j.r)}</span><span class="d">${esc(j.d)}</span>
    <p>${esc(j.p)}</p>
    ${j.s ? `<div class="stat">${esc(j.s)}<small>${esc(j.sl)}</small></div>` : ''}
  </div>`).join('');

$('#proj').innerHTML = projects.map(p => `
  <div class="pj reveal"><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><span class="t">${esc(p.g)}</span></div>`).join('');

const cats = Object.keys(skills);
$('#chipBar').innerHTML = ['All', ...cats].map((c, i) => `<button type="button" aria-pressed="${i === 0}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
$('#skills').innerHTML = cats.flatMap(c => skills[c].map(s => `<span data-c="${esc(c)}">${esc(s)}</span>`)).join('');
$('#chipBar').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#chipBar button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const c = b.dataset.c;
  $$('#skills span[data-c]').forEach(s => {
    s.classList.toggle('dim', c !== 'All' && s.dataset.c !== c);
    s.classList.toggle('hit', c !== 'All' && s.dataset.c === c);
  });
});

/* photos from photos.js */
const photos = window.PHOTOS || [];
const fig = (p, cls) => `<figure class="ph reveal ${cls || ''}" tabindex="0" data-src="${esc(p.src)}" data-cap="${esc(p.caption)}">
  <img src="${esc(p.src)}" alt="${esc(p.caption)}" loading="lazy"><figcaption>${esc(p.caption)}</figcaption></figure>`;
$('#golfWall').insertAdjacentHTML('beforeend', photos.filter(p => p.section === 'golf').map(p => fig(p, p.full ? 'full' : p.wide ? 'wide' : '')).join(''));
$('#lifeReel').innerHTML = photos.filter(p => p.section === 'life').map(p => fig(p)).join('');

/* ---------- lede words light up on scroll ---------- */
const lede = $('#lede');
lede.innerHTML = lede.innerHTML.split(/(\s+)/).map(w => /\S/.test(w) ? `<span class="w">${w}</span>` : w).join('');
const words = $$('#lede .w');

/* ---------- reveal on view ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  const n = e.target.querySelector('[data-count]');
  if (n) count(n);
  io.unobserve(e.target);
}), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
$$('.reveal, .record').forEach(el => io.observe(el));

function count(el) {
  if (still) return;
  const end = +el.dataset.count, pre = el.dataset.pre || '', suf = el.dataset.suf || '', t0 = performance.now();
  const step = t => {
    const k = Math.min(1, (t - t0) / 1400), v = Math.round(end * (1 - (1 - k) ** 3));
    el.textContent = pre + v + suf;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- scroll effects ---------- */
const nav = $('#nav'), hero = $('.hero'), fill = $('#tlFill'), tl = $('#timeline');
const pars = $$('.parallax img');
const links = $$('.nav nav a[href^="#"]');
const secs = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
let lastY = 0, ticking = false;
function onScroll() {
  ticking = false;
  const y = scrollY, vh = innerHeight;
  nav.classList.toggle('solid', y > hero.offsetHeight - 80);
  nav.classList.toggle('hide', y > lastY && y > vh && y - lastY > 4);
  lastY = y;
  if (!still) {
    pars.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      img.style.transform = `translate3d(0,${(-8 + p * -10).toFixed(2)}%,0)`;
    });
    const lr = lede.getBoundingClientRect();
    const prog = Math.min(1, Math.max(0, (vh * .85 - lr.top) / (lr.height + vh * .35)));
    const lit = Math.round(prog * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < lit));
    const tr = tl.getBoundingClientRect();
    const tp = Math.min(1, Math.max(0, (vh * .8 - tr.top) / (tr.height * .6)));
    fill.style.transform = `scaleX(${tp.toFixed(3)})`;
  }
  let cur = null;
  secs.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * .4) cur = links[i]; });
  links.forEach(a => a.classList.toggle('on', a === cur));
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---------- hero video ---------- */
const hv = $('#heroVideo'), hb = $('#heroToggle');
if (still) { hv.removeAttribute('autoplay'); hv.pause(); hb.textContent = 'Play'; hb.setAttribute('aria-pressed', 'true'); }
hb.addEventListener('click', () => {
  if (hv.paused) { hv.play().catch(() => {}); hb.textContent = 'Pause'; hb.setAttribute('aria-pressed', 'false'); }
  else { hv.pause(); hb.textContent = 'Play'; hb.setAttribute('aria-pressed', 'true'); }
});

/* lazy play for in-page videos */
const vio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting && !still) v.play().catch(() => {}); else v.pause();
}), { threshold: .3 });
$$('video[data-lazyplay]').forEach(v => vio.observe(v));

/* ---------- life reel arrows ---------- */
const reel = $('#lifeReel');
const slide = d => reel.scrollBy({ left: d * reel.clientWidth * .6, behavior: still ? 'auto' : 'smooth' });
$('#lifePrev').addEventListener('click', () => slide(-1));
$('#lifeNext').addEventListener('click', () => slide(1));
reel.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') slide(-1); if (e.key === 'ArrowRight') slide(1); });

/* ---------- lightbox ---------- */
const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
let set = [], idx = 0, opener = null;
function show(i) {
  idx = (i + set.length) % set.length;
  const f = set[idx];
  lbImg.src = f.dataset.src; lbImg.alt = f.dataset.cap; lbCap.textContent = f.dataset.cap;
}
function open(f) {
  opener = f;
  const scope = f.closest('.wall, .reel, .feature') || document;
  set = [...scope.querySelectorAll('.ph[data-src]')];
  if (!set.length) set = [f];
  show(set.indexOf(f));
  lb.hidden = false; document.body.style.overflow = 'hidden';
  $('#lbClose').focus();
}
function close() { lb.hidden = true; document.body.style.overflow = ''; opener && opener.focus(); }
$$('.feature .ph').forEach(f => { const i = f.querySelector('img'); f.dataset.src = i.getAttribute('src'); f.dataset.cap = f.querySelector('figcaption').textContent; f.tabIndex = 0; });
document.addEventListener('click', e => { const f = e.target.closest('.ph[data-src]'); if (f && !lb.contains(f)) open(f); });
document.addEventListener('keydown', e => {
  const f = e.target.closest && e.target.closest('.ph[data-src]');
  if (f && (e.key === 'Enter' || e.key === ' ') && lb.hidden) { e.preventDefault(); open(f); return; }
  if (lb.hidden) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowRight') show(idx + 1);
  if (e.key === 'ArrowLeft') show(idx - 1);
});
$('#lbClose').addEventListener('click', close);
$('#lbPrev').addEventListener('click', () => show(idx - 1));
$('#lbNext').addEventListener('click', () => show(idx + 1));
lb.addEventListener('click', e => { if (e.target === lb) close(); });

/* ---------- copy email ---------- */
$('#copyEmail').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText($('#email').textContent); b.textContent = 'Copied'; }
  catch { b.textContent = 'Select and copy'; }
  setTimeout(() => b.textContent = 'Copy', 1800);
});
}
