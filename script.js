(function () {
'use strict';
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
var root = document.documentElement;
var shaant = matchMedia('(prefers-reduced-motion:reduce)').matches;
var wait = function (ms) { return new Promise(function (r) { setTimeout(r, shaant ? 0 : ms); }); };
function anim(el, kf, o) {
  return el.animate(kf, Object.assign({ fill: 'forwards', easing: 'ease-in-out' }, o, shaant ? { duration: 1, delay: 0 } : {})).finished.catch(function () {});
}

/* ---------- मेहमान का नाम (?g=... या ?to=...&n=...) ---------- */
var q = new URLSearchParams(location.search);
var g = q.get('g') ? Naam.dec(q.get('g')) : { name: (q.get('to') || '').slice(0, 60), n: (q.get('n') || '').replace(/\D/g, '').slice(0, 3) };
if (g.name) {
  $('#guest').textContent = g.name;
  var pd = $('#padharo'); pd.hidden = false; pd.textContent = 'श्रीमान् ' + g.name + ', पधारिए!'; $('.hero').classList.add('naam');
}
if (g.n) { $('#sadasya').hidden = false; $('#sadasya b').textContent = g.n; }
$('#uttar').href = 'https://wa.me/919829155635?text=' + encodeURIComponent(
  'सप्रेम नमस्कार 🙏\nगिरिश संग लीना के शुभ विवाह (26 जनवरी 2027) में हम ज़रूर आएंगे।' +
  (g.name ? '\n– ' + g.name : '') + (g.n ? '\nसदस्य: ' + g.n : ''));

/* ---------- कैलेंडर ---------- */
$$('[data-cal]').forEach(function (a) {
  var p = a.dataset.cal.split('|');
  a.target = '_blank'; a.rel = 'noopener';
  a.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(p[0] + ' · गिरिश संग लीना') +
    '&dates=' + p[1] + '/' + p[2] + '&location=' + encodeURIComponent('66, अशोक नगर, मंगलम कॉलोनी, शोभावतों की ढाणी, पाल रोड़, जोधपुर');
});

/* ---------- संगीत ---------- */
var gana = $('#gana'), dhun = $('#dhun'), chahiye = false;
gana.volume = .7;
function bajao(on) {
  chahiye = on;
  if (!on) { gana.pause(); dhun.setAttribute('aria-pressed', 'false'); return; }
  var p = gana.play();
  if (p) p.then(function () { dhun.setAttribute('aria-pressed', 'true'); })
          .catch(function () { chahiye = false; dhun.setAttribute('aria-pressed', 'false'); });
}
dhun.onclick = function () { bajao(gana.paused); };
var ac = null;
function dhwani() {
  if (!ac) { var A = window.AudioContext || window.webkitAudioContext; if (A) ac = new A(); }
  if (ac && ac.state === 'suspended') ac.resume();
  return ac;
}
function taan(f1, f2, t, dur, vol, type) {
  var o = ac.createOscillator(), v = ac.createGain();
  o.type = type || 'sine'; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur * .5);
  v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(v); v.connect(ac.destination); o.start(t); o.stop(t + dur);
}
function thap(t, freq, vol) {
  var n = ac.sampleRate * .05 | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
  for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
  var s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain();
  s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; v.gain.value = vol;
  s.connect(f); f.connect(v); v.connect(ac.destination); s.start(t);
}
var BOL = [[0, 1], [.15, 0], [.27, 0], [.39, 1]], BOL2 = [[0, 1], [.12, 0], [.2, 0], [.28, 0], [.4, 1], [.55, 1]], bolN = 0;
function dhol() {
  if (!dhwani()) return;
  var t = ac.currentTime + .01;
  (bolN++ % 3 === 2 ? BOL2 : BOL).forEach(function (b) {
    if (b[1]) { taan(135, 52, t + b[0], .42, .75); thap(t + b[0], 900, .5); }
    else { taan(430, 320, t + b[0], .11, .3, 'triangle'); thap(t + b[0], 2600, .7); }
  });
}
function ghanti() {
  if (!dhwani()) return;
  var t = ac.currentTime + .02;
  [[620, .22, 2.6], [1488, .12, 1.8], [2110, .07, 1.2], [3350, .04, .8]].forEach(function (h) { taan(h[0], h[0] * .998, t, h[2], h[1]); });
}
document.addEventListener('visibilitychange', function () {
  if (document.hidden) gana.pause(); else if (chahiye) bajao(true);
});

/* ---------- पंखुड़ियां ---------- */
var pc = $('#pankh'), px = pc.getContext('2d'), P = [], pr = 0, tPrev = 0, jhari = !shaant;
var dpr = Math.min(devicePixelRatio || 1, 2);
function naap() { pc.width = innerWidth * dpr; pc.height = innerHeight * dpr; }
naap(); addEventListener('resize', naap);
var RANG = ['#f47a12', '#ffb52e', '#ffd75a', '#d81e4f', '#ff6f8e'];
function pankhudi(x, y, vx, vy, sona) {
  P.push({ x: x, y: y, vx: vx, vy: vy, a: Math.random() * 6, va: (Math.random() - .5) * 4, f: Math.random() * 6,
    s: sona ? 1.5 + Math.random() * 2.5 : 6 + Math.random() * 7, c: sona ? '#ffe9a6' : RANG[Math.random() * RANG.length | 0],
    g: sona ? 240 : 46, life: sona ? 1.6 : 5.5 });
  if (!pr) { tPrev = 0; pr = requestAnimationFrame(chalo); }
}
var gendaImg = ['genda1', 'genda2'].map(function (n) { var i = new Image(); i.src = 'assets/img/' + n + '.webp'; return i; });
function phoolBarse(x0, x1, y, n) {
  if (shaant) return;
  for (var i = 0; i < n; i++) (function (i) { setTimeout(function () {
    pankhudi(x0 + Math.random() * (x1 - x0), y - Math.random() * 60, (Math.random() - .5) * 60, 60 + Math.random() * 90);
    if (i % 3 === 0) { var p = P[P.length - 1]; p.img = gendaImg[i % 2]; p.s = 9 + Math.random() * 8; p.g = 150; p.life = 4.5; }
  }, i * 22); })(i);
}
function varsha(n, x, y, zor) {
  if (shaant) return;
  for (var i = 0; i < n; i++) {
    var a = Math.random() * 6.283, v = zor * (.3 + Math.random() * .7);
    pankhudi(x, y, Math.cos(a) * v, Math.sin(a) * v - zor * .35, Math.random() < .4);
  }
}
function chalo(t) {
  var dt = tPrev ? Math.min((t - tPrev) / 1000, .05) : .016; tPrev = t;
  px.setTransform(dpr, 0, 0, dpr, 0, 0); px.clearRect(0, 0, innerWidth, innerHeight);
  P = P.filter(function (p) { return p.y < innerHeight + 30 && p.life > 0; });
  P.forEach(function (p) {
    p.life -= dt; p.f += dt * 2.2; p.vx *= 1 - dt * 1.1; p.vy += (p.g - p.vy * .9) * dt;
    p.x += (p.vx + Math.sin(p.f) * 22) * dt; p.y += p.vy * dt; p.a += p.va * dt;
    px.save(); px.translate(p.x, p.y); px.rotate(p.a); px.fillStyle = p.c; px.globalAlpha = Math.min(1, p.life * 1.2);
    if (p.img) { px.drawImage(p.img, -p.s, -p.s, p.s * 2, p.s * 2); px.restore(); return; }
    px.beginPath();
    if (p.g > 100) px.arc(0, 0, p.s, 0, 7);
    else { px.scale(1, .35 + .65 * Math.abs(Math.cos(p.f))); px.moveTo(-p.s, 0); px.quadraticCurveTo(-p.s * .2, -p.s * .8, p.s, 0); px.quadraticCurveTo(-p.s * .2, p.s * .8, -p.s, 0); }
    px.fill(); px.restore();
  });
  pr = P.length ? requestAnimationFrame(chalo) : 0;
}
setInterval(function () { if (jhari && !document.hidden && P.length < 22) pankhudi(Math.random() * innerWidth, -15, 0, 20); }, 420);

/* ---------- लिफ़ाफ़ा ---------- */
var lif = $('#lifafa'), env = $('#env'), front = $('#front'), back = $('#back'), seal = $('#seal'), hint = $('#hint'), page = $('#page'), vyast = false;
page.inert = true;

front.onclick = async function () {
  if (vyast) return; vyast = true; hint.style.opacity = 0;
  await anim(front, [{ transform: 'perspective(1100px) rotateY(0)' }, { transform: 'perspective(1100px) rotateY(90deg)' }], { duration: 380, easing: 'ease-in' });
  front.style.visibility = 'hidden'; back.hidden = false;
  hint.innerHTML = '<b>मुहर पर टैप करके खोलें</b><span>आवाज़ चालू रखें</span>'; hint.style.opacity = 1;
  await back.animate([{ transform: 'perspective(1100px) rotateY(-90deg)' }, { transform: 'perspective(1100px) rotateY(8deg)', offset: .75 }, { transform: 'perspective(1100px) rotateY(0)' }], { duration: shaant ? 1 : 620, easing: 'ease-out' }).finished;
  seal.focus({ preventScroll: true }); vyast = false;
};

seal.onclick = async function () {
  if (vyast) return; vyast = true;
  bajao(true); ghanti(); hint.style.opacity = 0; $('.lf-top').style.opacity = 0; seal.classList.add('toota');
  var r = seal.getBoundingClientRect(), card = $('.card'), fo = $('.flap-out'), fi = $('.flap-in');
  if (navigator.vibrate) navigator.vibrate(30);

  // मुहर टूटी
  await anim(seal, [{ transform: 'scale(1)' }, { transform: 'scale(.9)' }, { transform: 'scale(1.06)' }], { duration: 260 });
  varsha(46, r.left + r.width / 2, r.top + r.height / 2, 330);
  anim($('.sl'), [{ transform: 'none', opacity: 1 }, { transform: 'translate(-16%,0) rotate(-9deg)', opacity: 1, offset: .25 }, { transform: 'translate(-110%,190%) rotate(-80deg)', opacity: 0 }], { duration: 1000, easing: 'ease-in' });
  anim($('.sr'), [{ transform: 'none', opacity: 1 }, { transform: 'translate(16%,0) rotate(9deg)', opacity: 1, offset: .25 }, { transform: 'translate(110%,200%) rotate(75deg)', opacity: 0 }], { duration: 1000, easing: 'ease-in' });
  await wait(700);

  // ढक्कन खुला
  anim(env, [{ transform: 'none' }, { transform: 'translateY(' + Math.round(env.offsetHeight * .27) + 'px)' }], { duration: 1300, easing: 'cubic-bezier(.4,0,.2,1)' });
  await anim(fo, [{ transform: 'perspective(900px) rotateX(0)' }, { transform: 'perspective(900px) rotateX(90deg)' }], { duration: 520, easing: 'ease-in' });
  fo.style.visibility = 'hidden'; seal.style.visibility = 'hidden'; fi.style.visibility = 'visible';
  await anim(fi, [{ transform: 'perspective(900px) rotateX(-90deg)' }, { transform: 'perspective(900px) rotateX(0)' }], { duration: 520, easing: 'ease-out' });

  // कार्ड बाहर
  await anim(card, [{ transform: 'none' }, { transform: 'translateY(-66%)' }], { duration: 1150, easing: 'cubic-bezier(.45,0,.2,1)' });
  card.style.zIndex = 9;
  var c = card.getBoundingClientRect(), W = Math.min(innerWidth, 480), s = Math.max(W / c.width, innerHeight / c.height) * 1.03;
  var dx = innerWidth / 2 - (c.left + c.width / 2), dy = innerHeight / 2 - (c.top + c.height / 2);
  anim(card, [{ transform: 'translateY(-66%)' }, { transform: 'translate(' + dx + 'px,calc(-66% + ' + dy + 'px)) scale(' + s + ')' }], { duration: 1050, easing: 'cubic-bezier(.5,0,.2,1)' });
  await wait(760);

  scrollTo(0, 0); page.inert = false; dhun.hidden = false;
  await anim(lif, [{ opacity: 1 }, { opacity: 0 }], { duration: 520 });
  root.classList.add('khula'); root.classList.remove('locked');
  varsha(70, innerWidth / 2, innerHeight * .35, 460);
  jaancho();
  setTimeout(function () { jhari = false; }, 4000);
};

$('#phir').onclick = function () { location.reload(); };
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

/* ---------- स्क्रोल पर प्रकट ---------- */
function ekbaar(sel, cls, opt, fn) {
  var o = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add(cls); o.unobserve(e.target); if (fn) fn(e.target);
    });
  }, opt);
  $$(sel).forEach(function (e) { o.observe(e); });
}
function jaancho() {
  ekbaar('.rv', 'dikha', { rootMargin: '0px 0px -9% 0px' });
  ekbaar('.jodi', 'dikha', { threshold: .45 }, function (el) {
    setTimeout(function () { var r = el.getBoundingClientRect(); varsha(60, r.left + r.width / 2, r.top + r.height * .35, 360); }, 1500);
  });
  ekbaar('.jh', 'khul', { threshold: .55 });
  ekbaar('.aasman', 'udi', { threshold: .18 });
}
$$('.jtap').forEach(function (b) { b.onclick = function () { b.parentNode.classList.toggle('khul'); }; });

$('#phool').onclick = function () {
  var r = $('.jodi').getBoundingClientRect();
  phoolBarse(r.left + r.width * .1, r.right - r.width * .1, Math.max(0, r.top) - 20, 70);
  if (navigator.vibrate) navigator.vibrate(20);
};

/* ---------- फोन झुकाने पर ---------- */
if (!shaant && 'DeviceOrientationEvent' in window) addEventListener('deviceorientation', function (e) {
  if (e.gamma == null || scrollY > innerHeight) return;
  $('.hero').style.setProperty('--jhuk', Math.max(-1, Math.min(1, e.gamma / 25)).toFixed(2));
});

/* ---------- गहराई ---------- */
var hf = $('.hero .fort'), hc = $('.hero .city'), tick = false;
if (!shaant) addEventListener('scroll', function () {
  if (tick || scrollY > 1200) return; tick = true;
  requestAnimationFrame(function () {
    hf.style.setProperty('--py', scrollY * .16 + 'px'); hc.style.setProperty('--py', scrollY * .04 + 'px'); tick = false;
  });
}, { passive: true });

/* ---------- बारात की गिनती ---------- */
var lakshya = Date.parse('2027-01-26T17:00:00+05:30'), gi = $('#ginti');
function gino() {
  var s = Math.floor((lakshya - Date.now()) / 1000);
  if (s < 0) { gi.style.display = 'none'; return; }
  var z = function (k, v) { $('[' + k + ']', gi).textContent = String(v).padStart(2, '0'); };
  z('data-d', Math.floor(s / 86400)); z('data-h', Math.floor(s % 86400 / 3600)); z('data-m', Math.floor(s % 3600 / 60)); z('data-s', s % 60);
}
gino(); setInterval(gino, 1000);

/* ---------- आतिशबाज़ी ---------- */
(function () {
  var c = $('#atish'), x = c.getContext('2d'), S = [], on = false, id = 0, last = 0, next = 0, W, H;
  function fit() { W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; }
  fit(); addEventListener('resize', fit);
  function phata() {
    var X = W * (.12 + Math.random() * .76), Y = H * (.04 + Math.random() * .6), n = 46;
    var h = [['#ffd679', '#fff3c4'], ['#ff5d8f', '#ffd0e0'], ['#6fd3ff', '#e3f7ff'], ['#ff9c3a', '#ffe3b0']][Math.random() * 4 | 0];
    for (var i = 0; i < n; i++) {
      var a = i / n * 6.283, v = (i % 2 ? 120 : 72) * (.9 + Math.random() * .2);
      S.push({ x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1.7, c: h[i % 2] });
    }
  }
  function f(t) {
    if (!on) { id = 0; return; }
    var dt = Math.max(0, Math.min((t - last) / 1000, .05)); last = t;
    if (t > next) { phata(); next = t + 700 + Math.random() * 900; }
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H); x.lineCap = 'round'; x.lineWidth = 2;
    S = S.filter(function (p) { return (p.l -= dt) > 0; });
    S.forEach(function (p) {
      p.vx *= 1 - dt * 1.3; p.vy = p.vy * (1 - dt * 1.3) + 34 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      x.globalAlpha = Math.min(1, p.l) * .6; x.strokeStyle = p.c;
      x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(p.x - p.vx * .09, p.y - p.vy * .09); x.stroke();
    });
    x.globalAlpha = 1; id = requestAnimationFrame(f);
  }
  if (!shaant) new IntersectionObserver(function (e) {
    on = e[0].isIntersecting;
    if (on && !id) { fit(); last = performance.now(); id = requestAnimationFrame(f); }
  }).observe(c);
})();

/* ---------- निहारती पलकें: पतंगें ---------- */
(function () {
  var N = [['ध्रुविका', 19, 3], ['भाविका', 50, 0], ['वीरराज', 81, 4], ['वंशराज', 33, 21], ['हर्षिल', 67, 22], ['मीनल', 17, 39], ['हर्ष', 50, 41], ['नक्ष', 83, 39], ['माही', 31, 59], ['शानवी', 69, 60], ['साक्षी', 50, 77]];
  var R = [['#e4124f', '#ffb52e'], ['#1d4a96', '#ff6f3c'], ['#0d8a6a', '#ffd23c'], ['#8a1fa0', '#ff5d8f'], ['#f06c00', '#ffd23c'], ['#d1133c', '#2f6fc4']];
  var sv = '', h = '';
  N.forEach(function (k, i) {
    var y2 = k[2] + 18.5, r = R[i % 6];
    sv += '<path d="M' + k[1] + ' ' + y2 + 'Q' + (k[1] + (i % 2 ? 6 : -6)) + ' ' + (y2 + 100) / 2 + ' ' + (20 + i * 6) + ' 100" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1" vector-effect="non-scaling-stroke"/>';
    h += '<div class="pt" style="left:' + k[1] + '%;top:' + k[2] + '%;--a:' + r[0] + ';--b:' + r[1] + ';--dl:' + (i * .11).toFixed(2) + 's;animation-delay:' + (-i * .7).toFixed(1) + 's"><i></i><b>' + k[0] + '</b></div>';
  });
  $('#aasman').innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + sv + '</svg>' + h;
  $$('.pt').forEach(function (p, i) {
    p.onclick = function () {
      var s = i % 2 ? 1 : -1;
      p.animate([{ rotate: '0deg', translate: '0 0' }, { rotate: s * 200 + 'deg', translate: s * 24 + 'px -54px', offset: .45 }, { rotate: s * 360 + 'deg', translate: '0 0' }], { duration: shaant ? 1 : 1300, easing: 'cubic-bezier(.4,0,.2,1)' });
      var r = p.getBoundingClientRect(); varsha(14, r.left + r.width / 2, r.top + r.height / 2, 200);
    };
  });
})();

window.Shaadi = { varsha: varsha, phoolBarse: phoolBarse, dhol: dhol, shaant: shaant, dpr: dpr, guest: g };
})();
