/* बारात, सात फेरे, बाराती सेल्फी */
(function () {
'use strict';
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
var shaant = Shaadi.shaant, dpr = Shaadi.dpr;
var simit = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
function pragati(el) { var r = el.getBoundingClientRect(), d = r.height - innerHeight; return d > 0 ? simit(-r.top / d, 0, 1) : 1; }
function dikhe(el, fn, margin) { new IntersectionObserver(function (e) { fn(e[0].isIntersecting); }, { rootMargin: margin || '0px' }).observe(el); }

/* ================= बारात ================= */
(function () {
  var C = Chitra, J = $('#juloos'), path = $('#baratpath'), manch = $('.manch'), city = $('.manch .city'), fort = $('.manch .fort');
  // बाएं से दाएं: दूल्हा सबसे पीछे, हाथी सबसे आगे
  J.innerHTML = '<div class="sawari">' + C.chhatra() + C.ghodi() + '</div>' + [
    C.aadmi({ kaam: 'roshni', kurta: '#dff3ff', safa: '#8a1fa0', safa2: '#ff8fd0' }),
    C.aurat({ lehnga: '#0d8a6a', odhni: '#ff5d8f', choli: '#7a1f6b' }),
    C.aadmi({ kaam: 'naach', kurta: '#ffd9a0', safa: '#e8620c', safa2: '#ffd75a' }),
    C.aadmi({ kaam: 'dhol', kurta: '#f3f0ff', safa: '#14726b', safa2: '#ffd75a' }),
    C.aurat({ lehnga: '#d81e4f', odhni: '#ffb52e' }),
    C.aadmi({ kaam: 'turhi', kurta: '#b3123d', got: '#ffe9a6', safa: '#1d4a96', safa2: '#8cc6ff', patka: '#ffd23c' }),
    C.aadmi({ kaam: 'naach', kurta: '#e7ffe9', safa: '#d81e4f', safa2: '#ffd75a', patka: '#e8620c', moonch: 0 }),
    C.aadmi({ kaam: 'dhol', kurta: '#ffe6ee', safa: '#e8620c', safa2: '#fff1a8' }),
    C.aurat({ lehnga: '#6a1fa0', odhni: '#ffd23c', choli: '#0d6a8a' }),
    C.aadmi({ kaam: 'roshni', kurta: '#fff1d6', safa: '#b3123d', safa2: '#ff8a3c' })
  ].join('') + C.haathi();

  var sawari = $('.sawari', J), W = 0, vw = 0, s0 = 0, x = null, on = false;
  function naap() { W = J.offsetWidth; vw = manch.clientWidth; s0 = sawari.offsetWidth; }
  function chalo() {
    if (!on) return;
    var p = pragati(path), lakshya = -W + vw * .42 + p * ((vw - s0) / 2 + W - vw * .42);
    x = x === null || shaant ? lakshya : x + (lakshya - x) * .14;
    J.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
    city.style.setProperty('--px', (30 - p * 60).toFixed(1) + 'px'); fort.style.setProperty('--px', (12 - p * 24).toFixed(1) + 'px');
    requestAnimationFrame(chalo);
  }
  naap(); addEventListener('resize', naap);
  dikhe(path, function (v) {
    manch.classList.toggle('chal', v && !shaant);
    if (v && !on) { on = true; naap(); requestAnimationFrame(chalo); } else if (!v) on = false;
  });

  $('#taal').onclick = function (e) {
    Shaadi.dhol(); if (navigator.vibrate) navigator.vibrate([30, 60, 20]);
    Shaadi.varsha(34, e.clientX || innerWidth / 2, e.clientY || innerHeight * .7, 380);
    if (!shaant) $$('.aadmi,.aurat', J).forEach(function (c, i) {
      c.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-26px) rotate(' + (i % 2 ? 6 : -6) + 'deg)' }, { transform: 'translateY(0)' }, { transform: 'translateY(-14px)' }, { transform: 'translateY(0)' }], { duration: 620, delay: i * 18, easing: 'ease-out' });
    });
  };
})();

/* ================= सात फेरे ================= */
(function () {
  var V = [['पहला', 'घर में अन्न की बरकत रहे'], ['दूसरा', 'तन और मन में बल रहे'], ['तीसरा', 'धन-धान्य सदा बढ़ता रहे'], ['चौथा', 'सुख-दुख में साथ रहे'], ['पांचवां', 'परिवार फले-फूले'], ['छठा', 'हर ऋतु में प्रेम रहे'], ['सातवां', 'जनम-जनम की मित्रता रहे']];
  var sec = $('#phere'), mandap = $('.mandap'), pj = $('#pj'), pf = $('#pf'), diye = $('#diye'), kis = 0, th = 0, on = false, pura = false;
  pj.innerHTML = Chitra.jodi();
  diye.innerHTML = V.map(function () { return '<svg viewBox="0 0 34 34"><g class="lau"><circle cx="17" cy="11" r="15" fill="url(#jyoti)"/><path d="M17 1C23 9 22 16 17 19C12 16 11 9 17 1Z" fill="#ffd23c"/><path d="M17 8C20 12 19 16 17 18C15 16 14 12 17 8Z" fill="#fff8dc"/></g><path d="M3 19H31C30 28 24 32 17 32S4 28 3 19Z" fill="#c9622a"/><path d="M3 19H31L30 22H4Z" fill="#f0a04a"/></svg>'; }).join('');
  var D = $$('svg', diye), W, H, jw, jh;
  function naap() { W = mandap.clientWidth; H = mandap.clientHeight; jh = pj.offsetHeight; jw = pj.offsetWidth; }
  function chalo() {
    if (!on) return;
    var p = pragati(sec), lakshya = simit(p / .94, 0, 1) * 7;
    th = shaant ? lakshya : th + (lakshya - th) * .1;
    var a = th * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a);
    // अग्नि हमेशा दाएं हाथ की ओर: सामने बाईं तरफ चलते हैं, पीछे दाईं तरफ
    var X = W / 2 - W * .24 * s - jw / 2, Y = -(H * .105 + H * .12 * (1 - c) / 2), sc = .78 + .22 * (c + 1) / 2, sx = simit(-c * 5, -1, 1);
    pj.style.transform = 'translate3d(' + X.toFixed(1) + 'px,' + Y.toFixed(1) + 'px,0) scale(' + (sc * (Math.abs(sx) < .12 ? .12 * (sx < 0 ? -1 : 1) : sx)).toFixed(3) + ',' + sc.toFixed(3) + ')';
    pj.style.zIndex = c > 0 ? 7 : 3;
    var k = simit(Math.floor(th + .02), 0, 6), jale = Math.floor(th + .06);
    D.forEach(function (d, i) { d.classList.toggle('jal', i < jale); });
    if (k !== kis) {
      kis = k; pf.innerHTML = '<b>' + V[k][0] + ' फेरा</b><span>' + V[k][1] + '</span>';
      if (!shaant) pf.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'ease-out' });
    }
    var ab = th > 6.94;
    if (ab !== pura) {
      pura = ab; mandap.classList.toggle('sampann', ab);
      if (ab) { Shaadi.varsha(70, innerWidth / 2, innerHeight * .4, 480); Shaadi.phoolBarse(innerWidth / 2 - W / 2, innerWidth / 2 + W / 2, 0, 60); }
    }
    requestAnimationFrame(chalo);
  }
  naap(); addEventListener('resize', naap);
  mandap.style.setProperty('--x', 0); pj.style.transformOrigin = '50% 100%';

  /* अग्नि */
  var cv = $('#agni'), x = cv.getContext('2d'), L = [], last = 0;
  function aag(t) {
    if (!on) return;
    var dt = Math.min((t - last) / 1000, .05); last = t;
    var w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    for (var i = 0; i < 3; i++) if (L.length < 110) L.push({ x: w / 2 + (Math.random() - .5) * w * .26, y: h - 12, v: h * (.45 + Math.random() * .5), r: w * (.07 + Math.random() * .07), l: 1, d: .9 + Math.random() * .7, f: Math.random() * 6 });
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, w, h); x.globalCompositeOperation = 'lighter';
    L = L.filter(function (p) { return (p.l -= dt * p.d) > 0; });
    L.forEach(function (p) {
      p.y -= p.v * dt; p.x += (w / 2 - p.x) * dt * 1.1 + Math.sin(p.f + p.y * .03) * 18 * dt;
      var R = p.r * (.35 + p.l * .75), gr = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, R), q = p.l;
      gr.addColorStop(0, 'rgba(255,' + Math.round(90 + 150 * q) + ',' + Math.round(20 + 80 * q * q) + ',' + (.55 * q) + ')'); gr.addColorStop(1, 'rgba(230,40,0,0)');
      x.fillStyle = gr; x.beginPath(); x.arc(p.x, p.y, R, 0, 7); x.fill();
    });
    requestAnimationFrame(aag);
  }
  dikhe(sec, function (v) {
    if (v && !on) { on = true; naap(); last = performance.now(); requestAnimationFrame(chalo); requestAnimationFrame(aag); } else if (!v) on = false;
  });
})();

/* ================= बाराती सेल्फी ================= */
(function () {
  var cv = $('#sc'), x = cv.getContext('2d'), file = $('#sc-file'), ctl = $('#sc-ctl'), share = $('#sc-share'), hint = $('#sc-hint'), slider = $('#sc-naap'), rangBox = $('#rang');
  var WIN = { x: 110, y: 168, w: 860, h: 820 }, photo = null, ph = { x: 0, y: 0, s: 1 }, pehna = 'safa', rang = 0, ac = { x: 540, y: 430, w: 520, r: 0 };
  var RANG = [['#d81e4f', '#ff6f8e', '#ffd75a'], ['#e8620c', '#ff9c3a', '#fff1a8'], ['#14726b', '#2fb39a', '#ffd23c'], ['#1d4a96', '#4f8de0', '#ff8fb8']];

  function svgImg(s) { var i = new Image(); i.onload = draw; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); return i; }
  function pic(n) { var i = new Image(); i.onload = draw; i.src = 'assets/img/' + n + '.webp'; return i; }

  function safaSVG(c) {
    var a = c[0], b = c[1], d = c[2], s = '', i;
    var dome = 'M64 352C20 190 128 70 296 66C470 64 580 180 538 352C484 286 400 256 300 256C202 256 118 288 64 352Z';
    // पीछे से आगे की लपेट: ऊपर की पट्टियां
    var up = ['M40 330C120 120 330 60 560 190', 'M44 286C140 90 330 40 560 140', 'M70 226C170 80 320 50 520 110'];
    var l = ['M30 366C120 268 240 214 420 128', 'M30 336C120 226 230 170 380 100'], r = ['M572 366C480 268 360 220 190 138', 'M572 338C490 236 380 178 240 112'];
    var band = function (p, col, w) { return '<path d="' + p + '" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="' + (w + 8) + '"/><path d="' + p + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"/><path d="' + p + '" fill="none" stroke="' + d + '" stroke-width="' + w + '" stroke-dasharray="5 23" opacity=".75"/><path d="' + p + '" transform="translate(0 ' + (-w * .3) + ')" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="' + w * .22 + '"/>'; };
    s += '<path d="M520 300C590 330 600 430 566 560C546 540 524 532 498 540C520 450 516 380 488 330Z" fill="' + a + '"/><path d="M540 330C572 390 566 470 546 540M524 326C548 390 542 470 522 532" fill="none" stroke="' + d + '" stroke-width="7" opacity=".8"/><path d="M566 560C546 540 524 532 498 540L494 556C520 548 544 556 562 576Z" fill="#f2c14e"/>';
    s += '<clipPath id="k"><path d="' + dome + '"/></clipPath><g clip-path="url(#k)"><path d="' + dome + '" fill="' + a + '"/>';
    for (i = 0; i < up.length; i++) s += band(up[2 - i], i % 2 ? a : b, 46);
    s += band(r[1], a, 48) + band(l[1], b, 48) + band(r[0], b, 52) + band(l[0], a, 54);
    s += '<path d="' + dome + '" fill="url(#gs)"/></g><path d="M64 352C118 288 202 256 300 256C400 256 484 286 538 352" fill="none" stroke="#f2c14e" stroke-width="9"/>';
    // मोती और कलगी
    s += '<path d="M306 196C380 206 450 190 506 150" fill="none" stroke="#fff8e6" stroke-width="10" stroke-dasharray="1 13" stroke-linecap="round"/>';
    s += '<path d="M300 150C272 92 288 34 338 6C352 52 344 108 314 154Z" fill="#fffaf0"/><path d="M306 150C300 100 314 50 336 14M304 120l-14-16M308 96l-12-18M316 70l-8-20M308 124l20-12M314 98l20-14M322 72l14-16" fill="none" stroke="#d9cdb8" stroke-width="3"/>';
    s += '<path d="M306 140C338 160 344 206 306 240C268 206 274 160 306 140Z" fill="#f2c14e" stroke="#8a5410" stroke-width="4"/><path d="M306 162C324 176 326 200 306 218C286 200 288 176 306 162Z" fill="#b3123d"/><ellipse cx="300" cy="180" rx="5" ry="8" fill="#fff" opacity=".6"/><circle cx="306" cy="252" r="9" fill="#fff8e6"/><circle cx="276" cy="196" r="7" fill="#1f8a5f"/><circle cx="336" cy="196" r="7" fill="#1f8a5f"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="620" height="590" viewBox="0 0 620 590"><defs><radialGradient id="gs" cx=".42" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient></defs>' + s + '</svg>';
  }
  function borlaSVG() {
    var m = function (p, w) { return '<path d="' + p + '" fill="none" stroke="#8a5410" stroke-width="' + (w + 5) + '"/><path d="' + p + '" fill="none" stroke="#f2c14e" stroke-width="' + w + '"/><path d="' + p + '" fill="none" stroke="#fff8e6" stroke-width="' + (w + 5) + '" stroke-dasharray="1 ' + (w + 13) + '" stroke-linecap="round"/>'; };
    return '<svg xmlns="http://www.w3.org/2000/svg" width="620" height="330" viewBox="0 0 620 330"><defs><radialGradient id="g" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff6cf"/><stop offset=".45" stop-color="#e9b955"/><stop offset="1" stop-color="#7a4708"/></radialGradient></defs>' +
      m('M30 290C70 150 180 78 310 72C440 78 550 150 590 290', 9) + m('M310 4V80', 9) +
      [[96, 188], [150, 136], [216, 98], [404, 98], [470, 136], [524, 188]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="13" fill="url(#g)"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#b3123d"/><circle cx="' + p[0] + '" cy="' + (p[1] + 24) + '" r="7" fill="#fff8e6"/>'; }).join('') +
      '<circle cx="310" cy="126" r="46" fill="url(#g)" stroke="#8a5410" stroke-width="3"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<circle cx="310" cy="96" r="7" fill="' + (a % 90 ? '#1f8a5f' : '#b3123d') + '" transform="rotate(' + a + ' 310 126)"/>'; }).join('') + '<circle cx="310" cy="126" r="13" fill="#b3123d"/><path d="M310 172v16" stroke="#f2c14e" stroke-width="5"/><circle cx="310" cy="198" r="12" fill="#fff8e6"/></svg>';
  }

  var taiyaar = false, I = null, SAFA = [], BORLA = null, NAMUNA = [];
  function taiyaari() {
    if (taiyaar) return; taiyaar = true;
    I = { ban: pic('bandhani'), toran: pic('toran'), girish: pic('girish'), leena: pic('leena'), genda: pic('genda1') };
    SAFA = RANG.map(function (c) { return svgImg(safaSVG(c)); }); BORLA = svgImg(borlaSVG());
    var big = function (s) { return svgImg(s.replace('<svg ', '<svg width="480" height="944" ')); };
    NAMUNA = [big(Chitra.aadmi({ kaam: 'naach', kurta: '#ffd9a0', safa: '#d81e4f', safa2: '#ffd75a' })), big(Chitra.aurat({ lehnga: '#0d8a6a', odhni: '#ffb52e', choli: '#7a1f6b' }))];
    if (document.fonts) Promise.all([document.fonts.load('50px Rozha', 'शादी'), document.fonts.load('50px Rozha', '2027')]).then(draw);
  }
  dikhe($('#selfie'), function (v) { if (v) taiyaari(); }, '1200px');

  function mehrab() {
    var p = new Path2D(), m = new DOMMatrix([WIN.w / 252, 0, 0, WIN.h / 400, WIN.x, WIN.y]);
    p.addPath(new Path2D('M0 400V166Q-6 136 24 128Q20 94 58 86Q60 52 98 46Q108 24 126 4Q144 24 154 46Q192 52 194 86Q232 94 228 128Q258 136 252 166V400Z'), m); return p;
  }
  var ok = function (i) { return i && i.complete && i.naturalWidth; };
  function gaina() { return pehna === 'safa' ? SAFA[rang] : pehna === 'borla' ? BORLA : null; }

  function draw() {
    if (!taiyaar) return;
    var w = 1080, h = 1350, win = mehrab(), i, g;
    if (ok(I.ban)) { for (var a = 0; a < w; a += 216) for (var b = 0; b < h; b += 216) x.drawImage(I.ban, a, b, 216, 216); } else { x.fillStyle = '#a20d35'; x.fillRect(0, 0, w, h); }
    g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(78,6,32,.75)'); g.addColorStop(.4, 'rgba(122,10,44,.45)'); g.addColorStop(1, 'rgba(60,2,22,.9)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    if (ok(I.toran)) x.drawImage(I.toran, 0, -8, 1080, 430);
    x.lineJoin = 'round';
    x.strokeStyle = '#8a5410'; x.lineWidth = 60; x.stroke(win); x.strokeStyle = '#fff6e3'; x.lineWidth = 52; x.stroke(win); x.strokeStyle = '#e8891c'; x.lineWidth = 18; x.stroke(win);
    x.save(); x.clip(win);
    g = x.createRadialGradient(540, 560, 60, 540, 600, 620); g.addColorStop(0, '#b3264c'); g.addColorStop(1, '#3a0016'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    if (photo) {
      var s = Math.max(WIN.w / photo.width, WIN.h / photo.height) * ph.s, pw = photo.width * s, phh = photo.height * s;
      x.drawImage(photo, WIN.x + WIN.w / 2 - pw / 2 + ph.x, WIN.y + WIN.h / 2 - phh / 2 + ph.y, pw, phh);
    } else {
      if (ok(NAMUNA[0])) x.drawImage(NAMUNA[0], 180, 330, 340, 669);
      if (ok(NAMUNA[1])) x.drawImage(NAMUNA[1], 540, 330, 351, 669);
    }
    x.restore();
    i = gaina();
    if (photo && ok(i)) {
      var gh = ac.w * i.naturalHeight / i.naturalWidth;
      x.save(); x.translate(ac.x, ac.y); x.rotate(ac.r); x.shadowColor = 'rgba(20,0,8,.5)'; x.shadowBlur = 22; x.shadowOffsetY = 10; x.drawImage(i, -ac.w / 2, -gh / 2, ac.w, gh); x.restore();
    }
    // नीचे की पट्टी
    g = x.createLinearGradient(0, 1000, 0, 1040); g.addColorStop(0, 'rgba(78,6,32,0)'); g.addColorStop(1, '#4e0620'); x.fillStyle = g; x.fillRect(0, 1000, w, 350);
    x.fillStyle = '#f4cf72'; x.fillRect(84, 978, 912, 22); x.fillStyle = '#8a5410'; x.fillRect(84, 996, 912, 5);
    x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.fillStyle = '#ffe9a6'; x.font = '50px Rozha, Mangal, serif'; x.fillText('मैं हूँ इनकी शादी का बाराती', 540, 1076);
    if (ok(I.girish)) x.drawImage(I.girish, 140, 1106, 320, 151); if (ok(I.leena)) x.drawImage(I.leena, 640, 1104, 290, 157);
    x.fillStyle = '#fff'; x.font = '46px Rozha, Mangal, serif'; x.fillText('संग', 548, 1204);
    x.font = '42px Rozha, Mangal, serif'; x.fillStyle = '#ffedc9'; x.fillText('26 जनवरी 2027, जोधपुर', 540, 1318);
    if (ok(I.genda)) { x.drawImage(I.genda, 40, 1260, 76, 76); x.drawImage(I.genda, 964, 1260, 76, 76); }
  }

  /* रंग और पहनावा */
  rangBox.innerHTML = RANG.map(function (c, i) { return '<button type="button" aria-label="रंग ' + (i + 1) + '" aria-pressed="' + (i === 0) + '" style="background:linear-gradient(135deg,' + c[0] + ' 50%,' + c[2] + ' 50%)"></button>'; }).join('');
  $$('button', rangBox).forEach(function (b, i) { b.onclick = function () { rang = i; $$('button', rangBox).forEach(function (o, j) { o.setAttribute('aria-pressed', i === j); }); draw(); }; });
  $$('.pehnawa button').forEach(function (b) {
    b.onclick = function () {
      pehna = b.dataset.p; $$('.pehnawa button').forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
      rangBox.hidden = pehna !== 'safa'; slider.parentNode.hidden = !pehna; draw();
    };
  });
  slider.oninput = function () { ac.w = +slider.value; draw(); };

  /* फोटो */
  file.onchange = function () {
    var f = file.files[0]; if (!f) return;
    var i = new Image(), u = URL.createObjectURL(f);
    i.onload = function () {
      photo = i; ph = { x: 0, y: 0, s: 1 }; ac = { x: 540, y: 430, w: +slider.value, r: 0 };
      ctl.hidden = share.hidden = hint.hidden = false; $('#sc-lbl span').textContent = 'दूसरी फोटो'; cv.classList.add('pakad'); draw();
    };
    i.onerror = function () { hint.hidden = false; hint.textContent = 'यह फोटो नहीं खुली। कोई दूसरी फोटो चुनिए।'; };
    i.src = u;
  };

  /* खिसकाना, दो उंगली से छोटा-बड़ा */
  var U = {}, kya = null, pichhla = null;
  function jagah(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * 1080, y: (e.clientY - r.top) / r.height * 1350 }; }
  cv.addEventListener('pointerdown', function (e) {
    if (!photo) return; cv.setPointerCapture(e.pointerId); U[e.pointerId] = jagah(e);
    var k = Object.keys(U); pichhla = null;
    if (k.length === 1) { var p = U[k[0]]; kya = pehna && Math.hypot(p.x - ac.x, p.y - ac.y) < ac.w * .6 ? 'ac' : 'ph'; }
  });
  cv.addEventListener('pointermove', function (e) {
    if (!U[e.pointerId]) return;
    var p = jagah(e), q = U[e.pointerId], dx = p.x - q.x, dy = p.y - q.y; U[e.pointerId] = p;
    var k = Object.keys(U);
    if (k.length === 1) { if (kya === 'ac') { ac.x += dx; ac.y += dy; } else { ph.x += dx; ph.y += dy; } }
    else {
      var A = U[k[0]], B = U[k[1]], n = { d: Math.hypot(A.x - B.x, A.y - B.y), a: Math.atan2(B.y - A.y, B.x - A.x) };
      if (pichhla) {
        var z = n.d / pichhla.d;
        if (kya === 'ac') { ac.w = simit(ac.w * z, 180, 1000); ac.r += n.a - pichhla.a; slider.value = ac.w; } else ph.s = simit(ph.s * z, .5, 5);
      }
      pichhla = n;
    }
    draw();
  });
  ['pointerup', 'pointercancel'].forEach(function (ev) { cv.addEventListener(ev, function (e) { delete U[e.pointerId]; pichhla = null; }); });

  /* भेजना */
  share.onclick = function () {
    try {
      cv.toBlob(function (b) {
        if (!b) return;
        var f = new File([b], 'girish-sang-leena.jpg', { type: 'image/jpeg' });
        if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: 'गिरिश संग लीना' }).catch(function () {});
        else { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f.name; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); }
        Shaadi.varsha(60, innerWidth / 2, innerHeight / 2, 420);
      }, 'image/jpeg', .9);
    } catch (e) { hint.hidden = false; hint.textContent = 'फोटो सेव नहीं हुई। वेबसाइट का ऑनलाइन लिंक खोलकर फिर कीजिए।'; }
  };
})();
})();
