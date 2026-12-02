'use strict';
const MEDIA_BASE = 'https://samdsmithuk.gitlab.io/dsplab';
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

// every animation in reading order, with its area and topic
const ALL = [];
LIBRARY.forEach((a, ai) => a.topics.forEach((t) => t.items.forEach((it, k) =>
  ALL.push({ ...it, ai, area: a.area, topic: t, step: k + 1, of: t.items.length }))));
const byId = Object.fromEntries(ALL.map((x, i) => [x.id, i]));
const plain = (h) => h.replace(/<[^>]+>/g, ' ');
ALL.forEach((x) => { x.hay = [x.title, x.desc, plain(x.notes), x.topic.name, x.area].join(' ').toLowerCase(); });

const mins = Math.round(ALL.reduce((s, x) => s + x.dur, 0) / 60);
$('#stats').textContent = `${ALL.length} animations · ${LIBRARY.reduce((s, a) => s + a.topics.length, 0)} topics · ${Math.floor(mins / 60)} h ${mins % 60} min to watch in all`;

// topic map and topic menu
$('#map').innerHTML = LIBRARY.map((a, ai) => `<section class="area" style="--ac:var(--a${ai})"><h2>${esc(a.area)}</h2><ul>` +
  a.topics.map((t) => `<li><a href="#t-${t.id}">${esc(t.name)}<span>${t.items.length}</span></a></li>`).join('') + '</ul></section>').join('');
LIBRARY.forEach((a) => {
  const g = document.createElement('optgroup'); g.label = a.area;
  a.topics.forEach((t) => g.append(new Option(t.name, t.id)));
  $('#jump').append(g);
});
$('#jump').onchange = (e) => { const el = document.getElementById('t-' + e.target.value); if (el) el.scrollIntoView(); e.target.value = ''; };

// the topic sections
const q = $('#q'), snd = $('#snd');
function render() {
  const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), soundOnly = snd.getAttribute('aria-pressed') === 'true';
  const keep = (x) => (!soundOnly || x.sound) && words.every((w) => x.hay.includes(w));
  let html = '', n = 0;
  LIBRARY.forEach((a, ai) => a.topics.forEach((t) => {
    const items = ALL.filter((x) => x.topic === t && keep(x));
    if (!items.length) return;
    n += items.length;
    html += `<section class="topic" id="t-${t.id}" style="--ac:var(--a${ai})"><div class="topic-head"><h3>${esc(t.name)}</h3>` +
      `<span class="area-tag">${esc(a.area)}</span></div><p class="blurb">${esc(t.blurb)}</p><div class="grid">` +
      items.map((x) => `<button type="button" class="card" data-id="${x.id}" aria-label="${esc(x.title)}${x.sound ? ', has sound' : ''}, ${fmt(x.dur)}">` +
        `<div class="thumb"><img loading="lazy" alt="" src="${MEDIA_BASE}/posters/${x.id}.jpg">` +
        `<div class="badges" aria-hidden="true">${x.sound ? '<span>&#128266;</span>' : ''}<span>${fmt(x.dur)}</span></div></div>` +
        `<div class="meta"><h4><span class="step" aria-hidden="true">${x.step}</span>${esc(x.title)}</h4><p>${esc(x.desc)}</p></div></button>`).join('') + '</div></section>';
  }));
  $('#main').innerHTML = html || '<p class="empty">No animations match. Try a different word.</p>';
  $('#count').textContent = words.length || soundOnly ? `${n} of ${ALL.length} animations` : '';
}
q.addEventListener('input', render);
snd.onclick = () => { snd.setAttribute('aria-pressed', snd.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); render(); };
render();

// Safari (and every browser on iPhone and iPad) only plays a video from a server that sends part of a file at a time.
// GitLab Pages always sends the whole file, so there the page downloads each video first and plays it from memory.
// Add ?download=1 to the address to try this in another browser.
const UA = navigator.userAgent;
const DOWNLOAD_FIRST = /[?&]download=1/.test(location.search) || /iPhone|iPad|iPod/.test(UA) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ||
  (/Safari\//.test(UA) && !/Chrome|Chromium|CriOS|FxiOS|Edg|OPR|Android/.test(UA));
const blobs = new Map();                                   // the last few downloaded videos, so going back is instant
async function videoUrl(id) {
  const url = `${MEDIA_BASE}/videos/${id}.mp4`;
  if (!DOWNLOAD_FIRST) return url;
  if (!blobs.has(id)) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(r.status);
    blobs.set(id, URL.createObjectURL(await r.blob()));
    while (blobs.size > 6) { const [k, u] = blobs.entries().next().value; URL.revokeObjectURL(u); blobs.delete(k); }
  } else { const u = blobs.get(id); blobs.delete(id); blobs.set(id, u); }
  return blobs.get(id);
}

// a silent preview on hover, on devices with a mouse
const canPreview = matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
let hoverT = 0;
$('#main').addEventListener('click', (e) => { const c = e.target.closest('.card'); if (c) open(byId[c.dataset.id]); });
if (canPreview) {
  $('#main').addEventListener('mouseover', (e) => {
    const c = e.target.closest('.card'); if (!c || c.contains(e.relatedTarget)) return;
    clearTimeout(hoverT);
    hoverT = setTimeout(() => {
      const th = c.querySelector('.thumb'); let v = th.querySelector('video');
      const start = () => { v.currentTime = v.duration * 0.3; v.play().then(() => v.classList.add('on')).catch(() => {}); };
      if (!v) { v = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'auto' });
        v.setAttribute('aria-hidden', 'true'); th.insertBefore(v, th.querySelector('.badges'));
        v.addEventListener('loadedmetadata', start, { once: true });
        videoUrl(c.dataset.id).then((u) => { v.src = u; }).catch(() => {});
      } else start();
    }, 350);
  });
  $('#main').addEventListener('mouseout', (e) => {
    const c = e.target.closest('.card'); if (!c || c.contains(e.relatedTarget)) return;
    clearTimeout(hoverT);
    const v = c.querySelector('video'); if (v) { v.pause(); v.classList.remove('on'); }
  });
}

// the player
const dlg = $('#dlg'), vid = $('#dvid');
let cur = -1, opener = null;
function open(i) {
  if (!dlg.open) opener = document.activeElement;
  cur = (i + ALL.length) % ALL.length;
  const x = ALL[cur], next = ALL[cur + 1];
  dlg.style.setProperty('--ac', `var(--a${x.ai})`);
  $('#dcrumb').textContent = `${x.topic.name} · ${x.step} of ${x.of}`;
  $('#dtitle').textContent = x.title + (x.sound ? ' 🔊' : '');
  $('#dnotes').innerHTML = (x.desc ? `<h5>What it shows</h5><p>${esc(x.desc)}</p>` : '') +
    (x.notes ? `<h5>Step by step</h5>${x.notes}` : '') +
    (next ? `<div class="up-next"><button type="button" data-go="${cur + 1}"><small>${next.topic === x.topic ? 'Next in ' + esc(x.topic.name) : 'Next topic: ' + esc(next.topic.name)}</small>${esc(next.title)} &rarr;</button></div>` : '');
  vid.poster = `${MEDIA_BASE}/posters/${x.id}.jpg`;
  vid.removeAttribute('src'); vid.load();
  if (!dlg.open) dlg.showModal();
  $('#dnotes').scrollTop = 0;
  history.replaceState(null, '', '#' + x.id);
  const mine = cur;
  $('#dload').textContent = 'Loading the animation…'; $('#dload').hidden = !DOWNLOAD_FIRST;
  videoUrl(x.id).then((u) => {
    if (cur !== mine || !dlg.open) return;                // moved on while it was downloading
    $('#dload').hidden = true;
    vid.src = u; vid.play().catch(() => {});             // if the browser won't autoplay, the play button is there
  }).catch(() => { if (cur === mine) $('#dload').textContent = 'This animation could not be loaded. Check your connection and try again.'; });
}
function close() { dlg.close(); }
dlg.addEventListener('close', () => {
  vid.pause(); vid.removeAttribute('src'); vid.load();
  history.replaceState(null, '', location.pathname + location.search);
  const c = document.querySelector(`.card[data-id="${ALL[cur].id}"]`) || opener; if (c) c.focus();
});
$('#dclose').onclick = close;
$('#dprev').onclick = () => open(cur - 1);
$('#dnext').onclick = () => open(cur + 1);
$('#dnotes').addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) open(+b.dataset.go); });
dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
document.addEventListener('keydown', (e) => {
  if (!dlg.open || e.target.tagName === 'INPUT') return;
  if (e.key === 'ArrowRight') open(cur + 1); else if (e.key === 'ArrowLeft') open(cur - 1);
});

// a link to one animation (…/#Sampling) opens it straight away; a link to a topic (…/#t-filters) scrolls there
const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (id in byId) open(byId[id]); };
addEventListener('hashchange', fromHash);
fromHash();
