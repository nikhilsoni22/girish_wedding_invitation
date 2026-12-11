/* बारात के सारे चित्र (SVG)। हर चित्र दाईं ओर चल रहा है, पैर viewBox के तल पर। */
var Chitra = (function () {
  var CH = '#c58a5c', CHG = '#9c6239', SONA = '#f2c14e', KALA = '#2a1410';

  function svg(w, h, cls, body, x, y) {
    return '<svg xmlns="http://www.w3.org/2000/svg" class="ck ' + cls + '" viewBox="' + (x || 0) + ' ' + (y || 0) + ' ' + w + ' ' + h + '" style="--vh:' + h + '" aria-hidden="true">' + body + '</svg>';
  }
  function chhaya(cx, cy, rx) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + rx * .13 + '" fill="#05031c" opacity=".45"/>'; }

  /* चेहरा + साफा, केंद्र (60,62) */
  function chehra(o) {
    var s = o.safa || '#d81e4f', s2 = o.safa2 || '#ff8a3c';
    return '<path d="M82 46C96 52 99 74 92 104C88 100 85 96 80 98C84 78 82 64 78 56Z" fill="' + s + '"/><path d="M85 52C94 62 94 80 90 100" fill="none" stroke="' + s2 + '" stroke-width="3"/>' +
      '<rect x="53" y="76" width="15" height="18" rx="6" fill="' + CHG + '"/>' +
      '<ellipse cx="61" cy="62" rx="19" ry="22" fill="' + CH + '"/><ellipse cx="42" cy="64" rx="4" ry="6" fill="' + CHG + '"/>' +
      '<path d="M54 60q4-3.500 8 0M68 60q4-3.500 8 0" stroke="' + KALA + '" stroke-width="2.400" fill="none" stroke-linecap="round"/>' +
      '<path d="M53 54q5-3 9-.5M68 53.500q5-2.500 8 .5" stroke="' + KALA + '" stroke-width="1.800" fill="none" stroke-linecap="round"/>' +
      '<path d="M66 60q4 6 0 9" stroke="' + CHG + '" stroke-width="2" fill="none"/>' +
      (o.moonch === 0 ? '' : '<path d="M65 72C60 69 54 72 50 69C52 77 61 77 65 74C69 77 78 77 80 69C76 72 70 69 65 72Z" fill="' + KALA + '"/>') +
      '<path d="M59 77q6 5 12 0" stroke="#7a2418" stroke-width="2.200" fill="none" stroke-linecap="round"/>' +
      '<path d="M37 57C29 30 46 13 63 13C83 13 93 32 85 56C76 45 50 44 37 57Z" fill="' + s + '"/>' +
      '<path d="M38 54C44 34 66 24 86 34M36 45C46 27 64 18 80 22M85 54C76 38 56 32 37 46" fill="none" stroke="' + s2 + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="64" cy="37" r="5" fill="' + SONA + '"/><circle cx="64" cy="37" r="2.200" fill="#b3123d"/><path d="M64 32C60 20 64 10 72 4C73 14 71 24 66 32Z" fill="#fff6dd"/>';
  }
  function haath(x1, y1, x2, y2, x3, y3, col, cls) {
    return '<g class="' + cls + '" style="transform-origin:' + x1 + 'px ' + y1 + 'px"><path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'L' + x3 + ' ' + y3 + '" fill="none" stroke="' + col + '" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' + x3 + '" cy="' + y3 + '" r="7.500" fill="' + CH + '"/></g>';
  }
  function tangein(col) {
    var t = function (x, c) { return '<g class="tg ' + c + '" style="transform-origin:' + x + 'px 170px"><path d="M' + x + ' 168V222" stroke="' + col + '" stroke-width="14" stroke-linecap="round"/><path d="M' + (x - 8) + ' 224q0-7 8-7h6q8 1 13 7q3 3 0 5h-27z" fill="#7a1a12"/><path d="M' + (x + 18) + ' 225q6-2 4-9" stroke="#7a1a12" stroke-width="3" fill="none" stroke-linecap="round"/></g>'; };
    return t(51, 't1') + t(69, 't2');
  }

  /* पुरुष: o.kurta, o.safa, o.safa2, o.kaam = naach|dhol|turhi|roshni|chhatra */
  function aadmi(o) {
    var k = o.kurta || '#fff1d6', g = o.got || SONA, kaam = o.kaam || 'naach', pichhe = '', aage = '';
    var dhad = '<path d="M37 93Q60 82 83 93L92 182Q60 194 28 182Z" fill="' + k + '"/><path d="M83 93L92 182Q80 187 70 189L72 92Z" fill="#000" opacity=".1"/>' +
      '<path d="M28 176Q60 188 92 176V183Q60 195 28 183Z" fill="' + g + '"/><path d="M60 90V186" stroke="' + g + '" stroke-width="3"/><path d="M50 88Q60 104 70 88" fill="none" stroke="' + g + '" stroke-width="3"/>' +
      '<path d="M34 128Q60 138 87 128L88 138Q60 148 33 138Z" fill="' + (o.patka || '#d81e4f') + '"/><path d="M46 138l-6 34 10 3 4-34z" fill="' + (o.patka || '#d81e4f') + '"/>';
    if (kaam === 'naach') { pichhe = haath(42, 99, 20, 74, 28, 38, k, 'hl'); aage = haath(79, 99, 103, 80, 98, 44, k, 'hr'); }
    if (kaam === 'dhol') {
      aage = '<path d="M40 92L84 150" stroke="#7a1a12" stroke-width="6"/><g class="dholak"><path d="M24 126Q60 108 96 126L96 172Q60 190 24 172Z" fill="#b5541c"/><path d="M24 126Q60 108 96 126L96 138Q60 120 24 138Z" fill="#fff" opacity=".18"/><path d="M34 122L46 178L58 117L70 181L82 120L92 174" fill="none" stroke="#ffe3a0" stroke-width="2.500"/><ellipse cx="22" cy="149" rx="9" ry="25" fill="#fff1d6" stroke="#8a3410" stroke-width="4"/><ellipse cx="98" cy="149" rx="9" ry="25" fill="#fff1d6" stroke="#8a3410" stroke-width="4"/></g>' +
        haath(40, 99, 14, 116, 14, 132, k, 'hl dh') + haath(81, 99, 108, 116, 108, 132, k, 'hr dh') + '<path class="danda" d="M108 134l-8 22" stroke="#ffe3a0" stroke-width="4" stroke-linecap="round"/>';
    }
    if (kaam === 'turhi') {
      pichhe = haath(44, 99, 56, 122, 82, 92, k, 'x');
      aage = '<g class="turhi"><path d="M68 75L118 60L121 66L70 80Z" fill="' + SONA + '"/><path d="M112 60C128 56 136 46 142 36L150 78C142 70 132 68 116 69Z" fill="' + SONA + '"/><ellipse cx="146" cy="57" rx="7" ry="22" fill="#a86d14" transform="rotate(-10 146 57)"/></g>' + haath(80, 99, 106, 106, 104, 74, k, 'x');
    }
    if (kaam === 'roshni') {
      pichhe = haath(42, 99, 24, 80, 34, 44, k, 'x') + haath(79, 99, 98, 80, 88, 44, k, 'x');
      aage = '<g transform="translate(60 8)"><path d="M-30 4h60l-8 10h-44z" fill="#b57a1c"/><path d="M0 4V-62M0-10C-40-10-48-28-48-40M0-10C40-10 48-28 48-40M0-24C-22-24-26-38-26-50M0-24C22-24 26-38 26-50" fill="none" stroke="' + SONA + '" stroke-width="5" stroke-linecap="round"/>' +
        [[-48, -50], [48, -50], [-26, -62], [26, -62], [0, -74]].map(function (p) { return '<circle class="jyoti" cx="' + p[0] + '" cy="' + p[1] + '" r="26" fill="url(#jyoti)"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#fff8dc"/>'; }).join('') + '</g>';
    }
    var r = kaam === 'roshni';
    return svg(r ? 160 : kaam === 'turhi' ? 156 : 120, r ? 336 : 236, 'aadmi ' + kaam, '<g class="uchhal">' + chhaya(60, 230, 38) + tangein(o.payjama || '#fffaf0') + pichhe + dhad + chehra(o) + aage + '</g>', r ? -20 : 0, r ? -100 : 0);
  }

  /* महिला: नाचती हुई, o.lehnga, o.odhni */
  function aurat(o) {
    var l = o.lehnga || '#d81e4f', d = o.odhni || '#ffb52e';
    return svg(124, 236, 'aurat naach', '<g class="uchhal">' + chhaya(62, 230, 48) +
      '<path d="M40 40C22 70 24 120 10 176C28 186 40 170 44 130Z" fill="' + d + '"/><path d="M12 170C26 176 36 166 41 140" fill="none" stroke="#fff3c4" stroke-width="3"/>' +
      haath(46, 100, 20, 86, 18, 48, CH, 'hl') +
      '<g class="ghaghra"><path d="M46 132H78L116 222Q62 244 8 222Z" fill="' + l + '"/><path d="M53 134L34 229M62 134V234M71 134L90 229" stroke="#000" stroke-opacity=".14" stroke-width="5"/><path d="M12 212Q62 232 112 212L116 222Q62 244 8 222Z" fill="' + SONA + '"/><path d="M22 190Q62 206 102 190" fill="none" stroke="' + SONA + '" stroke-width="4"/><path d="M30 172Q62 184 94 172" fill="none" stroke="#fff3c4" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/></g>' +
      '<path d="M46 120h32l-1 14H47z" fill="' + CH + '"/><path d="M44 94Q62 86 80 94L78 123H46Z" fill="' + (o.choli || '#7a0a2c') + '"/><path d="M46 118h32" stroke="' + SONA + '" stroke-width="4"/>' +
      '<rect x="55" y="78" width="14" height="16" rx="5" fill="' + CHG + '"/><ellipse cx="62" cy="62" rx="18" ry="21" fill="' + CH + '"/>' +
      '<path d="M43 64C40 40 52 36 62 36C74 36 84 42 81 64C80 54 72 50 64 46C58 52 46 54 43 64Z" fill="' + KALA + '"/>' +
      '<path d="M55 62q4-4 8 0M69 62q4-4 8 0" stroke="' + KALA + '" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M60 75q6 6 12 0" stroke="#a3122f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="65" cy="53" r="2.600" fill="#c3102f"/><circle cx="64" cy="43" r="4.500" fill="' + SONA + '"/>' +
      '<circle cx="44" cy="74" r="4" fill="' + SONA + '"/>' +
      '<path d="M40 70C32 34 48 24 62 24C78 24 90 36 84 62C80 44 70 37 62 37C50 37 44 48 46 70C46 92 52 110 78 124L76 134C46 124 40 98 40 70Z" fill="' + d + '"/><path d="M84 62C80 44 70 37 62 37C50 37 44 48 46 70" fill="none" stroke="#fff3c4" stroke-width="3"/>' +
      haath(78, 100, 104, 88, 108, 50, CH, 'hr') + '<path d="M101 64l14 2M102 70l12 2" stroke="#fff3c4" stroke-width="4"/></g>');
  }

  function haathi() {
    var g = '#8d7f98', gd = '#6d6079', gl = '#a89bb3';
    var pair = function (x, c, col) { return '<g class="pg ' + c + '" style="transform-origin:' + x + 'px 250px"><path d="M' + (x - 25) + ' 235L' + (x - 21) + ' 352Q' + x + ' 360 ' + (x + 21) + ' 352L' + (x + 25) + ' 235Z" fill="' + col + '"/><path d="M' + (x - 20) + ' 320h40v10h-40z" fill="' + SONA + '"/><path d="M' + (x - 16) + ' 349q5-7 10 0M' + (x - 4) + ' 350q5-7 10 0M' + (x + 7) + ' 349q5-7 10 0" fill="#e9dcc3"/></g>'; };
    return svg(470, 404, 'haathi', chhaya(220, 354, 170) +
      '<path class="poonch" style="transform-origin:62px 176px" d="M64 172C44 190 44 230 48 262" fill="none" stroke="' + gd + '" stroke-width="8" stroke-linecap="round"/><circle cx="48" cy="266" r="8" fill="#3a2c46"/>' +
      pair(122, 'p2', gd) + pair(286, 'p1', gd) +
      '<path d="M62 190C58 130 120 98 200 98C270 98 330 118 340 180C346 230 330 268 290 276C230 290 150 290 100 276C70 266 62 236 62 190Z" fill="' + g + '"/><path d="M70 230C100 280 250 290 320 250C310 280 270 284 200 286C120 286 80 270 70 230Z" fill="' + gd + '" opacity=".7"/>' +
      pair(96, 'p1', g) + pair(316, 'p2', g) +
      /* झूल */
      '<path d="M112 104C160 92 250 92 296 112L306 232Q204 258 104 230Z" fill="#b3123d"/><path d="M122 112C164 102 246 102 288 118L296 218Q204 242 114 217Z" fill="none" stroke="' + SONA + '" stroke-width="5"/>' +
      '<path d="M104 224Q204 252 306 226L305 238Q204 264 104 236Z" fill="' + SONA + '"/>' + [112, 136, 160, 184, 208, 232, 256, 280, 300].map(function (x) { return '<circle cx="' + x + '" cy="' + (262 - Math.abs(x - 204) * .22) + '" r="6" fill="#ff8a3c"/>'; }).join('') +
      '<g fill="' + SONA + '"><circle cx="205" cy="172" r="26" fill="none" stroke="' + SONA + '" stroke-width="4"/><circle cx="205" cy="172" r="9"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<ellipse cx="205" cy="155" rx="4.500" ry="8" transform="rotate(' + a + ' 205 172)"/>'; }).join('') + '<circle cx="148" cy="150" r="5"/><circle cx="148" cy="192" r="5"/><circle cx="262" cy="152" r="5"/><circle cx="262" cy="194" r="5"/></g>' +
      /* हौदा */
      '<path d="M136 100L146 60H258L272 104Q204 88 136 100Z" fill="#d9a12f"/><path d="M146 60H258l2 10H144z" fill="#8a5410"/><path d="M154 78h14v14h-14zM180 76h14v14h-14zM206 76h14v14h-14zM232 79h14v14h-14z" fill="#b3123d"/>' +
      '<g transform="translate(152 -22) scale(.42)"><path d="M37 93Q60 82 83 93L90 196H30Z" fill="#fff1d6"/>' + chehra({ safa: '#e8620c', safa2: '#ffd75a' }) + '</g><g transform="translate(204 -22) scale(.42)"><path d="M37 93Q60 82 83 93L90 196H30Z" fill="#ffd9e2"/>' + chehra({ safa: '#14726b', safa2: '#ffd75a' }) + '</g>' +
      /* सिर, सूंड */
      '<path d="M300 196C286 140 306 92 350 90C390 88 414 116 414 152C420 190 418 226 420 254C424 276 440 280 450 268C456 260 466 268 460 278C446 304 408 302 398 268C392 244 388 226 380 214C350 232 312 226 300 196Z" fill="' + gl + '"/>' +
      '<path d="M396 190q10 4 20 0M396 210q10 4 22 0M398 232q10 4 22 0M402 254q10 4 20 0" fill="none" stroke="' + gd + '" stroke-width="3"/>' +
      '<path d="M376 206C392 232 412 244 440 236C424 226 408 210 400 194Z" fill="#fff6e3"/><path d="M400 222l10-16" stroke="' + SONA + '" stroke-width="5"/>' +
      '<g class="kaan" style="transform-origin:318px 130px"><path d="M332 112C296 92 262 116 264 160C266 206 292 232 316 222C340 210 346 160 332 112Z" fill="' + g + '"/><path d="M326 124C300 108 276 126 276 160C278 194 296 214 312 208C328 198 334 160 326 124Z" fill="#c9a3b0" opacity=".7"/><circle cx="298" cy="224" r="6" fill="' + SONA + '"/></g>' +
      '<ellipse cx="376" cy="158" rx="5" ry="6" fill="' + KALA + '"/><path d="M366 150q10-7 19 0" stroke="' + KALA + '" stroke-width="3" fill="none"/>' +
      '<path d="M336 100C356 84 392 86 408 120C406 150 400 168 396 186C390 160 368 128 336 100Z" fill="#b3123d" opacity=".92"/><path d="M336 100C368 128 390 160 396 186M352 96C378 116 396 140 400 166" fill="none" stroke="' + SONA + '" stroke-width="4"/><circle cx="388" cy="122" r="8" fill="' + SONA + '"/><circle cx="388" cy="122" r="3.500" fill="#1d4a96"/>' +
      '', 0, -40);
  }

  function ghodi() {
    var w = '#f6efe6', wd = '#d6c9bd', b = '#3d2a26';
    var pair = function (x, c, col, bend) {
      return '<g class="pg ' + c + '" style="transform-origin:' + x + 'px 250px"><path d="M' + (x - 17) + ' 228C' + (x - 16) + ' 262 ' + (x - 8) + ' 280 ' + (x - 7 + bend) + ' 300L' + (x - 6 + bend) + ' 342H' + (x + 8 + bend) + 'L' + (x + 8 + bend) + ' 300C' + (x + 12) + ' 280 ' + (x + 19) + ' 260 ' + (x + 19) + ' 228Z" fill="' + col + '"/><path d="M' + (x - 8 + bend) + ' 340h17l4 13h-23z" fill="' + b + '"/><path d="M' + (x - 8 + bend) + ' 318h17v7h-17z" fill="' + SONA + '"/></g>';
    };
    return svg(400, 394, 'ghodi', chhaya(190, 355, 140) +
      '<path class="poonch" style="transform-origin:72px 184px" d="M80 178C40 174 34 214 42 262C46 284 34 296 28 300C56 302 66 276 64 250C62 226 66 206 84 202Z" fill="' + b + '"/>' +
      pair(112, 'p2', wd, -6) + pair(246, 'p1', wd, 4) +
      '<path d="M74 204C70 172 100 160 134 166C172 172 204 168 226 156C244 138 252 108 272 88C282 76 296 70 308 74C322 84 338 104 352 122C360 134 354 146 342 146C328 146 316 136 306 134C298 152 290 176 284 200C280 226 262 240 240 244C200 254 150 252 118 244C88 240 76 226 74 204Z" fill="' + w + '"/>' +
      '<path d="M80 220C110 250 220 254 262 232C252 244 220 250 180 251C120 250 88 242 80 220Z" fill="' + wd + '"/>' +
      pair(100, 'p1', w, -8) + pair(252, 'p2', w, 8) +
      /* अयाल, मारवाड़ी कान */
      '<path d="M300 72C274 74 256 98 246 122C238 142 230 152 222 158C230 136 236 118 238 108C246 86 262 70 282 64Z" fill="' + b + '"/><path d="M294 76C292 60 298 52 306 50C304 58 306 66 304 74ZM306 74C304 60 308 50 316 48C312 58 316 66 312 76Z" fill="' + w + '"/>' +
      '<ellipse cx="316" cy="98" rx="4.500" ry="5" fill="' + KALA + '"/><path d="M309 92q7-5 13 0" stroke="' + KALA + '" stroke-width="2.500" fill="none"/><ellipse cx="346" cy="132" rx="3" ry="4" fill="' + b + '"/><path d="M332 140q8 2 14-1" stroke="#8a6a5a" stroke-width="2" fill="none"/>' +
      /* लगाम, कलगी, माला */
      '<path d="M300 80L318 134M306 112L340 108M326 92L336 138" fill="none" stroke="#b3123d" stroke-width="5"/><path d="M302 76Q300 48 316 26Q326 40 312 74Z" fill="#ff8a3c"/><path d="M308 74Q312 46 330 36Q330 56 314 76Z" fill="#d81e4f"/><circle cx="308" cy="76" r="6" fill="' + SONA + '"/>' +
      '<path d="M236 150Q264 226 296 152" fill="none" stroke="#ff8a3c" stroke-width="11" stroke-dasharray="1 10" stroke-linecap="round"/><path d="M230 158Q258 252 292 178" fill="none" stroke="#ffd23c" stroke-width="10" stroke-dasharray="1 10" stroke-linecap="round"/>' +
      /* झूल */
      '<path d="M112 164Q164 176 222 158L232 244Q166 264 106 240Z" fill="#b3123d"/><path d="M120 174Q166 184 216 168L223 232Q166 250 115 230Z" fill="none" stroke="' + SONA + '" stroke-width="4"/><path d="M106 236Q166 260 232 240L231 251Q166 272 106 247Z" fill="' + SONA + '"/>' + [114, 134, 154, 174, 194, 214, 228].map(function (x) { return '<circle cx="' + x + '" cy="' + (264 - Math.abs(x - 168) * .2) + '" r="5" fill="#ff8a3c"/>'; }).join('') +
      /* दूल्हा */
      '<path d="M150 168C150 196 176 204 196 220L192 262L210 266L218 214C214 190 196 172 184 160Z" fill="#fff6e3"/><path d="M190 258h22q10 4 14 12h-38z" fill="#7a1a12"/><path d="M222 268q6-2 4-9" stroke="#7a1a12" stroke-width="3" fill="none"/>' +
      '<path d="M136 66Q164 54 190 68L200 176Q164 190 128 174Z" fill="#fff0cf"/><path d="M166 62V180" stroke="' + SONA + '" stroke-width="4"/><path d="M128 168Q164 184 200 170V178Q164 192 127 181Z" fill="' + SONA + '"/><path d="M134 120Q164 132 196 122L197 134Q164 144 133 132Z" fill="#b3123d"/>' +
      '<path d="M140 130L96 190" stroke="#e8e8ee" stroke-width="7" stroke-linecap="round"/><path d="M146 122l-14 20" stroke="' + SONA + '" stroke-width="9" stroke-linecap="round"/><path d="M148 136l-20-12" stroke="' + SONA + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M138 70C132 108 148 128 162 150" fill="none" stroke="#ff8a3c" stroke-width="10" stroke-dasharray="1 9" stroke-linecap="round"/><path d="M190 72C196 108 180 130 166 150" fill="none" stroke="#ff8a3c" stroke-width="10" stroke-dasharray="1 9" stroke-linecap="round"/>' +
      '<g transform="translate(104 -22)">' + chehra({ safa: '#b3123d', safa2: '#ff5d5d', moonch: 1 }) + '</g>' +
      '<g class="sehra" style="transform-origin:164px 34px">' + [146, 153, 160, 167, 174, 181].map(function (x, i) { return '<path d="M' + x + ' 34V' + (84 - Math.abs(i - 2.5) * 3) + '" stroke="' + (i % 2 ? '#ffd23c' : '#fff6dd') + '" stroke-width="4.500" stroke-dasharray=".5 5.500" stroke-linecap="round"/>'; }).join('') + '<path d="M140 34Q164 24 190 35" fill="none" stroke="' + SONA + '" stroke-width="6"/></g>' +
      '<path d="M184 82L214 112L246 118" fill="none" stroke="#fff0cf" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><circle cx="248" cy="118" r="8" fill="' + CH + '"/><path d="M248 118Q290 130 326 118" fill="none" stroke="#7a1a12" stroke-width="3.500"/>', 0, -30);
  }

  /* छत्र: राजसी छाता */
  function chhatra() {
    return svg(150, 330, 'chhatra', '<path d="M75 40V326" stroke="' + SONA + '" stroke-width="6" stroke-linecap="round"/><g class="jhalar" style="transform-origin:75px 30px"><path d="M4 92C8 40 44 18 75 18C106 18 142 40 146 92Q110 78 75 84Q40 78 4 92Z" fill="#b3123d"/><path d="M52 82C50 50 62 24 75 18C88 24 100 50 98 82Q75 80 52 82Z" fill="#e8620c"/><path d="M4 92Q40 78 75 84Q110 78 146 92" fill="none" stroke="' + SONA + '" stroke-width="7"/>' + [6, 23, 40, 58, 75, 92, 110, 127, 144].map(function (x) { return '<path d="M' + x + ' 88v13" stroke="' + SONA + '" stroke-width="3"/><circle cx="' + x + '" cy="104" r="5" fill="#ffd23c"/>'; }).join('') + '<circle cx="75" cy="12" r="8" fill="' + SONA + '"/></g>');
  }

  /* फेरों के लिए वर-वधू */
  function jodi() {
    return svg(230, 240, 'jodi-ck', chhaya(62, 233, 46) + chhaya(172, 233, 40) +
      '<path d="M86 142C108 168 132 166 152 140" fill="none" stroke="#ffd23c" stroke-width="9" stroke-linecap="round"/><path d="M116 160l-5 22M122 160l7 22" stroke="#d81e4f" stroke-width="6" stroke-linecap="round"/>' +
      /* वधू */
      '<path d="M42 40C22 70 22 140 8 214C26 228 44 200 48 130Z" fill="#ff8a3c"/><path d="M46 132H82L116 222Q62 244 8 222Z" fill="#c3102f"/><path d="M12 212Q62 232 112 212L116 222Q62 244 8 222Z" fill="' + SONA + '"/><path d="M24 188Q62 204 102 188" fill="none" stroke="' + SONA + '" stroke-width="5"/><path d="M34 168Q62 178 92 168" fill="none" stroke="#fff3c4" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>' +
      '<path d="M44 94Q64 86 82 94L80 136H46Z" fill="#8d0f2c"/><path d="M50 92C52 112 74 112 78 92" fill="none" stroke="' + SONA + '" stroke-width="5"/><rect x="56" y="78" width="14" height="16" rx="5" fill="' + CHG + '"/><ellipse cx="63" cy="62" rx="18" ry="21" fill="' + CH + '"/><path d="M44 64C41 40 53 36 63 36C75 36 85 42 82 64C81 54 73 50 65 46C59 52 47 54 44 64Z" fill="' + KALA + '"/><path d="M57 64q4 3 8 0M70 64q4 3 8 0" stroke="' + KALA + '" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M62 76q5 4 10 0" stroke="#a3122f" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="66" cy="54" r="2.800" fill="#c3102f"/><circle cx="65" cy="43" r="5" fill="' + SONA + '"/><circle cx="76" cy="71" r="4.500" fill="none" stroke="' + SONA + '" stroke-width="1.800"/>' +
      '<path d="M40 74C32 34 48 22 63 22C80 22 92 36 85 60C80 44 72 37 63 37C50 37 44 48 46 72C46 96 52 122 46 150C40 130 38 100 40 74Z" fill="#e0143c"/><path d="M85 60C80 44 72 37 63 37C50 37 44 48 46 72C46 96 52 122 46 150" fill="none" stroke="' + SONA + '" stroke-width="4"/>' +
      '<path d="M78 100L98 124L88 142" fill="none" stroke="' + CH + '" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M93 130l10 5M90 136l9 4" stroke="#fff3c4" stroke-width="4"/>' +
      /* वर */
      '<g transform="translate(110 0)">' + tangein('#fffaf0') + '<path d="M37 93Q60 82 83 93L92 188Q60 200 28 188Z" fill="#fff0cf"/><path d="M28 182Q60 194 92 182V189Q60 201 28 189Z" fill="' + SONA + '"/><path d="M60 90V192" stroke="' + SONA + '" stroke-width="3.500"/><path d="M36 94C44 130 70 150 90 160L88 146C70 132 54 114 48 90Z" fill="#b3123d"/>' +
      '<path d="M40 96L32 124L42 142" fill="none" stroke="#fff0cf" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 96L92 126L88 150" fill="none" stroke="#fff0cf" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="88" cy="152" r="7" fill="' + CH + '"/>' + chehra({ safa: '#b3123d', safa2: '#ff5d5d' }) + '</g>');
  }

  return { aadmi: aadmi, aurat: aurat, haathi: haathi, ghodi: ghodi, chhatra: chhatra, jodi: jodi };
})();
