(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var A = 'assets/';
  var calma = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Textos: el español de la página está en el HTML ---------- */
  var en = {
    'meta.title': 'ACORNFERNO | Coming soon to Steam for PC, Mac and Linux',
    'meta.desc': 'A squirrel owes the devil and has to pay it off with bullets. Story, races and arena in pixel art. Coming soon to Steam for PC, Mac and Linux.',
    skip: 'Skip to content', load: 'Reading the fine print…', home: 'Back to TotoLab', sound: 'Sound',
    canvas: 'Minigame: Nogal shoots at the devil\'s debt collectors. Aim with the mouse or arrow keys and fire with a click or the space bar.',
    debt: 'Debt', hint: 'Shoot: click or tap the collectors', soon: 'Coming soon to Steam',
    'end.t': 'Debt paid', 'end.d': 'Seven souls, not one more. Too bad nobody reads the interest clause.',
    'end.again': 'Get in debt again', 'end.sign': 'Read the contract',
    'tr.t': 'You owe the devil. And the devil charges interest.',
    'tr.d': 'Nogal signed for a round of drinks and woke up owing seven souls. Now he has to cross the valley, boss by boss, all the way to Don Brasas\' office.',
    'tr.v': 'ACORNFERNO trailer', 'tr.play': 'Watch the trailer',
    'mo.t': 'Game modes', 'mo.h': 'Story', 'mo.c': 'Race', 'mo.a': 'Arena',
    'ro.t': 'Pick who goes into debt', 'ro.g': 'Characters', 'ro.drag': 'Drag to spin', 'ro.life': 'Health', 'ro.speed': 'Speed',
    'co.t': 'Contract with the devil', 'co.d': 'I, the undersigned, agree to wait patiently (or not) for the release of ACORNFERNO under the following terms:',
    'co.shop': 'Store', 'co.date': 'Date', 'co.soon': 'Coming soon', 'co.plat': 'Platforms', 'co.age': 'Age', 'co.adult': 'Adults only, 18+',
    'co.sign': 'Sign here', 'co.stamp': 'Soul accepted', 'co.small': 'Fine print: this signature is just for fun. It is not saved or sent anywhere.',
    'co.mail': 'Let me know when it launches', 'co.clear': 'Tear up the contract', 'co.devil': 'Sign here, champ.',
    foot: 'ACORNFERNO is in development. A game for adults 18 and over.'
  };
  var es = { 'meta.title': document.title, 'meta.desc': document.querySelector('meta[name=description]').content };
  document.querySelectorAll('[data-t]').forEach(function (e) { es[e.dataset.t] = e.textContent; });
  document.querySelectorAll('[data-ta]').forEach(function (e) { var p = e.dataset.ta.split(':'); if (!es[p[1]]) es[p[1]] = e.getAttribute(p[0]); });
  var lang = 'es';
  function L(o) { return o[lang]; }

  var MODOS = {
    historia: { t: { es: 'Siete capítulos, siete jefes', en: 'Seven chapters, seven bosses' }, d: { es: 'De la cantina al sótano del diablo, con armas prestadas, secuaces por todos lados y una deuda tatuada en la cola.', en: 'From the saloon to the devil\'s basement, with borrowed guns, henchmen everywhere and a debt tattooed on your tail.' } },
    carrera: { t: { es: 'Autos armados, cero frenos', en: 'Armed cars, zero brakes' }, d: { es: 'Ocho pistas por todo el valle. Agarra armas, guarda el turbo y no le des la espalda a nadie.', en: 'Eight tracks across the valley. Grab weapons, save your turbo and never turn your back on anyone.' } },
    arena: { t: { es: 'Ocho peleadores, quince armas', en: 'Eight fighters, fifteen weapons' }, d: { es: 'Todos contra todos. Hasta cuatro en pantalla dividida y hasta ocho en línea, con bots para completar la mesa.', en: 'Free-for-all. Up to four in split screen and up to eight online, with bots to fill the table.' } }
  };

  /* id, nombre, especie, cita, bio, auto, vida, velocidad (datos del juego) */
  var GENTE = [
    ['nogal', 'Nogal', ['Ardilla', 'Squirrel'], ['Ya valio.', 'Well, that\'s it.'], ['Vago que vive de crédito fácil. Firmó con el Diablo por una ronda de tragos.', 'Slacker living on easy credit. Signed with the Devil for a round of drinks.'], 'carrito', ['Carrito de súper con motor', 'Motorized shopping cart'], 100, 6],
    ['tronco', 'Tronco', ['Oso', 'Bear'], ['Cuenta abierta.', 'Tab\'s open.'], ['Cantinero ex boxeador. Cree que sigue siendo campeón.', 'Ex-boxer bartender. Thinks he\'s still the champ.'], 'barril', ['Barril de cerveza con ruedas', 'Beer barrel on wheels'], 150, 5],
    ['morcon', 'Morcón', ['Jabalí', 'Boar'], ['Despierten, borregos.', 'Wake up, sheeple.'], ['Granjero conspiranoico. La tierra es una bellota.', 'Conspiracy farmer. The earth is an acorn.'], 'jabali', ['Camioneta jabalí con antena', 'Boar truck with antenna'], 135, 5.2],
    ['tilin', 'Tilín', ['Mapache', 'Raccoon'], ['Compra la bajada, hermano.', 'Buy the dip, bro.'], ['Crypto-bro que vende NFTs de basura. Literal.', 'Crypto-bro selling garbage NFTs. Literally.'], 'contenedor', ['Contenedor de basura', 'Dumpster'], 100, 6],
    ['quesito', 'Quesito', ['Ratón', 'Mouse'], ['BOOM primero, preguntas después.', 'BOOM first, questions later.'], ['Ratón de cuarenta, diminuto, genio de la dinamita y fumador.', 'Tiny mouse in his forties. Dynamite genius, chain smoker.'], 'carrito_rc', ['Carrito RC gigante', 'Giant RC car'], 80, 7.2],
    ['sisa', 'Sisa', ['Comadreja', 'Weasel'], ['Eso te lo facturo.', 'I\'m billing you for that.'], ['Contadora corrupta del Diablo. Todo lo factura.', 'The Devil\'s crooked accountant. Bills for everything.'], 'sedan', ['Sedán gris de oficina', 'Gray office sedan'], 90, 6.6],
    ['garra', 'Garra', ['Gato', 'Cat'], ['Bonito lugar. Sería una pena…', 'Nice place. Shame if something happened…'], ['Mafioso de casino. Cobra protección hasta al aire.', 'Casino mobster. Charges protection money even on the air.'], 'limusina', ['Limusina recortada', 'Sawed-off limo'], 100, 6.2],
    ['vixa', 'Vixa', ['Zorra', 'Fox'], ['Nada personal.', 'Nothing personal.'], ['Pistolera influencer. Transmite cada balazo en vivo.', 'Gunslinger influencer. Streams every shot live.'], 'convertible', ['Convertible rosa con aro de luz', 'Pink convertible with ring light'], 85, 6.8],
    ['topacio', 'Topacio', ['Topo', 'Mole'], ['¡Vote por mí! …¿Dónde estoy?', 'Vote for me! …Where am I?'], ['Alcalde en campaña eterna. Promete todo. Ciego literal.', 'Mayor on an endless campaign. Promises everything. Literally blind.'], 'caravana', ['Caravana electoral con megáfono', 'Campaign van with megaphone'], 125, 5.4],
    ['zanca', 'Zanca', ['Liebre', 'Hare'], ['Su pedido llegó… en pedazos.', 'Your order arrived… in pieces.'], ['Repartidora de app explotada. 5 estrellas o despido.', 'Overworked delivery app rider. 5 stars or fired.'], 'scooter', ['Scooter con mochila térmica', 'Scooter with delivery bag'], 75, 7.5],
    ['brasas', 'Don Brasas', ['Chivo diablo', 'Devil goat'], ['Firme aquí, campeón.', 'Sign here, champ.'], ['El Diablo. Prestamista.', 'The Devil. Loan shark.'], 'roadster', ['Roadster infernal', 'Infernal roadster'], 130, 5.8]
  ];
  function T2(a) { return a[lang === 'es' ? 0 : 1]; }
  var porId = {}; GENTE.forEach(function (g) { porId[g[0]] = g; });

  /* Los siete lugares del valle. piso: línea donde caminan; foco: centro en celular; aire: color del cielo y chispas */
  var LUGARES = [
    { f: 'cantina', n: ['Cantina La Bellota Rota', 'The Broken Acorn Saloon'], jefe: 'tronco', sec: ['borracho'], piso: 143, foco: .62, cielo: '#1b0f2b', chispa: '#ffd27a' },
    { f: 'granja', n: ['Granja Pezuña', 'Hoof Farm'], jefe: 'morcon', sec: ['gallina', 'borrego', 'perro'], piso: 146, foco: .5, cielo: '#2a7fd6', chispa: '#fff1a8' },
    { f: 'pantano', n: ['Pantano Moho', 'Mold Swamp'], jefe: 'tilin', sec: ['sapo', 'mosquito'], piso: 148, foco: .66, cielo: '#040a18', chispa: '#b8ff6a' },
    { f: 'mina', n: ['Mina Carbonilla', 'Sooty Mine'], jefe: 'quesito', sec: ['carbonilla'], piso: 146, foco: .5, cielo: '#4a2f1b', chispa: '#ffb84a' },
    { f: 'fabrica', n: ['Fábrica Envasados Felices', 'Happy Canning Factory'], jefe: 'sisa', sec: ['lata'], piso: 148, foco: .5, cielo: '#1c1f26', chispa: '#ff9a3a' },
    { f: 'casino', n: ['Casino Doble o Nada', 'Double or Nothing Casino'], jefe: 'garra', sec: ['ficha', 'crupier'], piso: 146, foco: .5, cielo: '#14082a', chispa: '#ffc83d' },
    { f: 'sotano', n: ['El Sótano', 'The Basement'], jefe: 'brasas', sec: ['diablillo', 'contador'], piso: 146, foco: .5, cielo: '#170a1a', chispa: '#ff7a2a' }
  ];

  /* ---------- Carga de imágenes ---------- */
  var imgs = {};
  function img(src) {
    if (!imgs[src]) { var i = new Image(); i.src = A + src; imgs[src] = i; }
    return imgs[src];
  }
  function lista(i) { return i.complete && i.naturalWidth > 0; }
  function espera(i) { return lista(i) ? Promise.resolve() : new Promise(function (r) { i.addEventListener('load', r); i.addEventListener('error', r); }); }
  function pideLugar(n) {
    var l = LUGARES[n]; if (!l) return Promise.resolve();
    return Promise.all([img('escenas/' + l.f + '.webp'), img('sprites/e_' + l.jefe + '.webp')].concat(l.sec.map(function (s) { return img('sprites/e_' + s + '.webp'); })).map(espera));
  }

  /* ---------- Sonido: apagado hasta que la persona lo pide ---------- */
  var suena = false, musica = null, fx = {};
  function toca(n, v) {
    if (!suena) return;
    var a = fx[n] || (fx[n] = new Audio(A + 'audio/' + n + '.mp3'));
    a = a.paused ? a : a.cloneNode();
    a.volume = v || .5; a.currentTime = 0;
    var p = a.play(); if (p) p.catch(function () {});
  }
  function ponMusica() {
    var trailer = !$('video-trailer').paused;
    if (suena && !trailer && !document.hidden) {
      if (!musica) { musica = new Audio(A + 'audio/musica.mp3'); musica.loop = true; musica.volume = .3; }
      var p = musica.play(); if (p) p.catch(function () {});
    } else if (musica) musica.pause();
  }
  $('sonido').addEventListener('click', function () {
    suena = !suena; this.setAttribute('aria-pressed', String(suena)); ponMusica(); toca('ui_confirm');
  });
  document.addEventListener('visibilitychange', ponMusica);

  /* ================= PORTADA JUGABLE ================= */
  var cv = $('juego'), cx = cv.getContext('2d'), lienzo = $('lienzo'), globo = $('globo');
  var W = 320, H = 180, K = 4, B = 1;       // tamaño virtual, zoom en pantalla, zoom del fondo
  var CW = 80, CH = 96;
  var S = { n: 0, pagadas: 0, bichos: [], parts: [], tiros: [], mira: { x: 200, y: 90, t: -9 }, nogal: { dir: 0, disp: -1 }, t: 0, sal: 1, jefeEn: 5, jefeVino: false, iris: 1, cambia: 0, jugando: false, temblor: 0, fin: false, auto: 1.5 };

  function mide() {
    var w = lienzo.clientWidth, h = lienzo.clientHeight, dpr = window.devicePixelRatio || 1;
    var angosta = w / h < 1.05;
    K = angosta ? Math.max(w / 200, h / 330) : Math.max(w / 320, h / 180);
    K = Math.ceil(K * dpr) / dpr;
    W = Math.ceil(w / K); H = Math.ceil(h / K); B = H > 200 ? 2 : 1;
    cv.width = W; cv.height = H;
    cv.style.width = W * K + 'px'; cv.style.height = H * K + 'px';
    cx.imageSmoothingEnabled = false;
  }
  function fondoX() { var l = LUGARES[S.n]; return Math.round(Math.min(0, Math.max(W - 320 * B, W / 2 - 320 * B * (B > 1 ? l.foco : .5)))); }
  function yPiso() { return B > 1 ? H - 58 : H - 180 + LUGARES[S.n].piso; }
  function yNogal() { return B > 1 ? H - 6 : H - 3; }

  function nuevo(id, jefe) {
    var izq = Math.random() < .5, y = yPiso() + (jefe ? 0 : Math.round(Math.random() * 14 - 7));
    S.bichos.push({ id: id, jefe: jefe, x: izq ? -40 : W + 40, y: y, v: (izq ? 1 : -1) * (jefe ? 34 : 26 + Math.random() * 26), vida: jefe ? 6 : 1, t: Math.random(), est: 'corre', e: 0, meta: 0, para: 0 });
  }
  function part(x, y, n, color, fuerza, moneda) {
    for (var i = 0; i < n; i++) {
      var a = Math.random() * 6.28, f = fuerza * (.4 + Math.random() * .6);
      S.parts.push({ x: x, y: y, vx: Math.cos(a) * f, vy: Math.sin(a) * f - (moneda ? 70 : 20), c: color, t: 0, m: moneda, d: moneda ? 1.1 : .35 });
    }
  }
  function boca() {
    var d = S.nogal.dir, o = { 0: [0, -46], 1: [-26, -45], 2: [-38, -46], 3: [-24, -48], 4: [0, -66], 5: [24, -48], 6: [38, -46], 7: [26, -45] }[d];
    return { x: Math.round(W / 2) + o[0], y: yNogal() + o[1] };
  }
  function apunta(x, y) {
    S.mira.x = Math.max(0, Math.min(W, x)); S.mira.y = Math.max(0, Math.min(H, y)); S.mira.t = S.t;
    var dx = S.mira.x - W / 2, a = Math.abs(dx);
    S.nogal.dir = a < 9 ? 4 : a < 30 ? (dx < 0 ? 3 : 5) : (dx < 0 ? 2 : 6);
  }
  function dispara() {
    if (S.fin || S.cambia) return;
    if (S.nogal.disp >= 0 && S.nogal.disp < .16) return;
    S.nogal.disp = 0; if (!calma) S.temblor = .14;
    toca('shot_shotgun', .45);
    var b = boca(), m = S.mira, tol = B > 1 ? 24 : 19, dado = null;
    for (var i = 0; i < 5; i++) S.tiros.push({ x: b.x, y: b.y, u: m.x + Math.random() * 14 - 7, w: m.y + Math.random() * 14 - 7, t: 0 });
    S.bichos.forEach(function (z) {
      if (z.est === 'cae' || Math.abs(z.x - m.x) > tol || m.y > z.y + 6 || m.y < z.y - 80) return;
      if (!dado || Math.abs(z.x - m.x) < Math.abs(dado.x - m.x)) dado = z;
    });
    if (!dado) { part(m.x, m.y, 5, '#cdb39a', 50); return; }
    dado.vida--; dado.e = 0;
    part(m.x, m.y, 6, '#ffe58a', 80);
    toca('hit_flesh_1', .4);
    if (dado.vida > 0) { dado.est = 'duele'; part(dado.x, dado.y - 50, 2, '#ffc83d', 60, true); return; }
    dado.est = 'cae';
    part(dado.x, dado.y - 45, dado.jefe ? 26 : 7, '#ffc83d', dado.jefe ? 130 : 70, true);
    toca(dado.jefe ? 'explosion_big' : 'kill_ding', .4);
    if (dado.jefe) paga();
  }
  function paga() {
    S.pagadas++; S.jugando = true; pintaAlmas(true); globo.classList.remove('ve');
    S.bichos.forEach(function (z) { if (!z.jefe && z.est !== 'cae') { z.est = 'cae'; z.e = 0; } });
    S.cambia = .001; pideLugar(S.pagadas);
    if (S.pagadas === 7) S.fin = true;
  }
  function vaA(n) {
    S.n = n; S.bichos = []; S.parts = []; S.tiros = []; S.sal = .4; S.jefeEn = 4.5; S.jefeVino = false; S.cambia = 0;
    ponLugar(); pideLugar(n + 1);
  }
  function ponLugar() { $('lugar').textContent = T2(LUGARES[S.n].n); }
  function pintaAlmas(salta) {
    var h = ''; for (var i = 0; i < 7; i++) h += '<i class="' + (i < S.pagadas ? 'paga' : '') + (salta && i === S.pagadas - 1 ? ' nueva' : '') + '"></i>';
    $('almas').innerHTML = h;
    var r = 7 - S.pagadas; $('deuda-sr').textContent = r + (lang === 'es' ? ' almas' : ' souls');
  }
  $('otra').addEventListener('click', function () { $('fin').hidden = true; S.fin = false; S.pagadas = 0; pintaAlmas(); S.iris = 0; vaA(0); cv.focus({ preventScroll: true }); });

  function paso(dt) {
    S.t += dt;
    var n = S.nogal; if (n.disp >= 0) { n.disp += dt; if (n.disp > .2) n.disp = -1; }
    S.temblor = Math.max(0, S.temblor - dt);
    if (S.t - S.mira.t > 4 && n.disp < 0) n.dir = [0, 1, 0, 7][Math.floor(S.t / 1.6) % 4];

    if (S.cambia) {                                   // jefe vencido: se cierra el iris y se abre el lugar siguiente
      S.cambia += dt;
      if (S.cambia > 1.5) S.iris = Math.max(0, S.iris - dt * 2.4);
      if (S.cambia > 1.5 && S.iris === 0) {
        if (S.fin) { S.cambia = 0; S.bichos = []; S.iris = 1; $('fin').hidden = false; $('otra').focus({ preventScroll: true }); toca('car_fine', .5); }
        else vaA(S.pagadas);
      }
    } else if (S.iris < 1) S.iris = Math.min(1, S.iris + dt * 2.4);

    if (!S.cambia && !S.fin) {
      var l = LUGARES[S.n], vivos = S.bichos.filter(function (z) { return !z.jefe; }).length;
      S.sal -= dt; S.jefeEn -= dt;
      if (S.sal < 0 && vivos < (W > 260 ? 3 : 2)) { nuevo(l.sec[Math.floor(Math.random() * l.sec.length)], false); S.sal = .7 + Math.random() * 1.2; }
      if (!S.jefeVino && S.jefeEn < 0) { nuevo(l.jefe, true); S.jefeVino = true; }
      if (!S.jugando && !calma) {                     // mientras nadie juega, Nogal cobra solo (nunca a los jefes)
        S.auto -= dt;
        if (S.auto < 0) {
          var z = S.bichos.filter(function (q) { return !q.jefe && q.est === 'corre' && q.x > 16 && q.x < W - 16; })[0];
          if (z) { apunta(z.x + z.v * .02, z.y - 38); dispara(); S.auto = 1.7 + Math.random(); }
        }
      }
    }
    S.bichos.forEach(function (z) {
      z.t += dt; z.e += dt;
      if (z.est === 'duele' && z.e > .28) z.est = 'corre';
      if (z.est === 'para' && z.e > 1.9) { z.est = 'corre'; z.para = 2.5; }
      if (z.est === 'corre') {
        z.x += z.v * dt; z.para -= dt;
        var borde = z.jefe ? 26 : -44;
        if ((z.x < borde && z.v < 0) || (z.x > W - borde && z.v > 0)) z.v = -z.v;
        if (z.jefe && z.para < 0 && Math.abs(z.x - W * (z.v > 0 ? .7 : .3)) < 5) { z.est = 'para'; z.e = 0; }
      }
    });
    S.bichos = S.bichos.filter(function (z) { return !(z.est === 'cae' && z.e > 1.5); });
    S.parts.forEach(function (p) {
      p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.m) { p.vy += 330 * dt; var s = yPiso() + 8; if (p.y > s) { p.y = s; p.vy *= -.45; p.vx *= .6; } }
    });
    S.parts = S.parts.filter(function (p) { return p.t < p.d; });
    S.tiros.forEach(function (t) { t.t += dt; }); S.tiros = S.tiros.filter(function (t) { return t.t < .07; });
  }

  var CAE = [6, 7, 8, 9, 10];
  function pinta() {
    var l = LUGARES[S.n], f = img('escenas/' + l.f + '.webp');
    cx.setTransform(1, 0, 0, 1, 0, 0);
    cx.fillStyle = l.cielo; cx.fillRect(0, 0, W, H);
    if (S.temblor > 0) cx.translate(Math.round(Math.random() * 3 - 1.5), Math.round(Math.random() * 3 - 1.5));
    if (lista(f)) cx.drawImage(f, fondoX(), H - 180 * B, 320 * B, 180 * B);
    // chispas del lugar
    cx.fillStyle = l.chispa;
    for (var i = 0; i < 16; i++) {
      var v = 5 + (i * 7) % 9, tt = calma ? 0 : S.t;
      cx.fillRect(Math.round(((i * 71 + Math.sin(tt * .7 + i) * 9) % W + W) % W), Math.round(H - ((tt * v + i * 43) % H)), 1 + i % 2, 1 + i % 2);
    }
    S.bichos.slice().sort(function (a, b) { return a.y - b.y; }).forEach(function (z) {
      var im = img('sprites/e_' + z.id + '.webp'); if (!lista(im)) return;
      var c, r;
      if (z.est === 'corre') { r = z.v < 0 ? 0 : 1; c = Math.floor(z.t * 14) % 10; }
      else { r = 2; c = z.est === 'para' ? Math.floor(z.t * 5.5) % 4 : z.est === 'duele' ? (z.e < .14 ? 4 : 5) : CAE[Math.min(4, Math.floor(z.e * 9))]; }
      if (z.est === 'cae' && z.e > 1 && Math.floor(z.e * 16) % 2) return;
      var x = Math.round(z.x), y = Math.round(z.y);
      cx.fillStyle = 'rgba(0,0,0,.35)'; cx.fillRect(x - 15, y - 2, 30, 4); cx.fillRect(x - 11, y - 3, 22, 6);
      cx.drawImage(im, c * CW, r * CH, CW, CH, x - 40, y - 95, CW, CH);
      if (z.jefe && z.est !== 'cae') {
        cx.fillStyle = '#170a1a'; var by = y - ({ quesito: 58, sisa: 74, tilin: 76 }[z.id] || 97); cx.fillRect(x - 19, by, 38, 6);
        cx.fillStyle = '#e0302a'; cx.fillRect(x - 17, by + 2, Math.round(34 * z.vida / 6), 2);
      }
    });
    // Nogal
    var g = img('sprites/nogal_escopeta.webp'), nx = Math.round(W / 2), ny = yNogal(), d = S.nogal.dir;
    cx.fillStyle = 'rgba(0,0,0,.4)'; cx.fillRect(nx - 16, ny - 3, 32, 4); cx.fillRect(nx - 12, ny - 4, 24, 6);
    if (lista(g)) {
      var fila = S.nogal.disp >= 0 ? 4 + Math.min(5, Math.floor(S.nogal.disp * 30)) : Math.floor(S.t * 5.5) % 4;
      cx.drawImage(g, d * CW, fila * CH, CW, CH, nx - 40, ny - 95, CW, CH);
    }
    S.tiros.forEach(function (t) {
      var p = t.t / .07; cx.fillStyle = '#fff3b0';
      for (var q = 0; q < 5; q++) { var u = Math.min(1, p + q * .035); cx.fillRect(Math.round(t.x + (t.u - t.x) * u), Math.round(t.y + (t.w - t.y) * u), 1, 1); }
    });
    if (S.nogal.disp >= 0 && S.nogal.disp < .07) {
      var b = boca();
      cx.fillStyle = '#f0631e'; cx.fillRect(b.x - 7, b.y - 2, 15, 5); cx.fillRect(b.x - 2, b.y - 7, 5, 15); cx.fillRect(b.x - 5, b.y - 5, 11, 11);
      cx.fillStyle = '#ffe58a'; cx.fillRect(b.x - 4, b.y - 1, 9, 3); cx.fillRect(b.x - 1, b.y - 4, 3, 9); cx.fillRect(b.x - 2, b.y - 2, 5, 5);
    }
    S.parts.forEach(function (p) {
      var x = Math.round(p.x), y = Math.round(p.y);
      if (p.m) { var an = [4, 2, 1, 2][Math.floor(p.t * 12 + p.vx) & 3]; cx.fillStyle = '#a5561a'; cx.fillRect(x - (an >> 1), y - 4, an + 1, 5); cx.fillStyle = p.c; cx.fillRect(x - (an >> 1), y - 4, an, 4); }
      else { cx.fillStyle = p.c; cx.fillRect(x, y, 2, 2); }
    });
    if (!S.fin && S.t - S.mira.t < 4) {
      var mx = Math.round(S.mira.x), my = Math.round(S.mira.y);
      [['#170a1a', 1], ['#fff1c9', 0]].forEach(function (q) {
        cx.fillStyle = q[0]; var o = q[1];
        cx.fillRect(mx - 7 + o, my + o, 4, 1); cx.fillRect(mx + 4 + o, my + o, 4, 1); cx.fillRect(mx + o, my - 7 + o, 1, 4); cx.fillRect(mx + o, my + 4 + o, 1, 4);
      });
      cx.fillStyle = '#e0302a'; cx.fillRect(mx, my, 1, 1);
    }
    if (S.iris < 1) {                                 // iris cuadriculado
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.fillStyle = '#0c0510';
      var R = Math.hypot(W, H) / 2 * S.iris, p = 8;
      for (var y2 = 0; y2 < H; y2 += p) for (var x2 = 0; x2 < W; x2 += p) if (Math.hypot(x2 + 4 - W / 2, y2 + 4 - H / 2) > R) cx.fillRect(x2, y2, p, p);
    }
    // globo del jefe
    var j = S.bichos.filter(function (z) { return z.jefe && z.est === 'para'; })[0];
    globo.classList.toggle('ve', !!j);
    if (j) {
      var txt = T2(porId[j.id][3]); if (globo.textContent !== txt) globo.textContent = txt;
      var gw = globo.offsetWidth, gx = Math.max(8, Math.min(lienzo.clientWidth - gw - 8, j.x * K - gw / 2));
      var alto = { quesito: 60, sisa: 76, tilin: 78 }[j.id] || 99;
      globo.style.transform = 'translate(' + Math.round(gx) + 'px,' + Math.round(lienzo.clientHeight - (H - j.y + alto) * K - globo.offsetHeight - 12) + 'px)';
    }
  }

  function punto(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / K, (e.clientY - r.top) / K]; }
  var baja = null;
  function juega() { if (!S.jugando) { S.jugando = true; $('pista').textContent = L({ es: 'Vence al jefe para pagar un alma', en: 'Beat the boss to pay one soul' }); } }
  cv.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') { var p = punto(e); apunta(p[0], p[1]); } });
  cv.addEventListener('pointerdown', function (e) {
    if (e.button) return;
    if (e.pointerType === 'mouse') { var p = punto(e); apunta(p[0], p[1]); juega(); dispara(); } else baja = [e.clientX, e.clientY];
  });
  cv.addEventListener('pointerup', function (e) {        // con el dedo: tocar dispara, arrastrar baja la página
    if (e.pointerType === 'mouse' || !baja) return;
    if (Math.hypot(e.clientX - baja[0], e.clientY - baja[1]) < 14) { var p = punto(e); apunta(p[0], p[1]); juega(); dispara(); }
    baja = null;
  });
  cv.addEventListener('pointercancel', function () { baja = null; });
  cv.addEventListener('keydown', function (e) {
    var m = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key];
    if (m) { e.preventDefault(); apunta(S.mira.x + m[0], S.mira.y + m[1]); juega(); }
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); apunta(S.mira.x, S.mira.y); juega(); dispara(); }
  });
  if ('ResizeObserver' in window) new ResizeObserver(mide).observe(lienzo); else addEventListener('resize', mide);
  mide();

  /* ================= PLANTEL ================= */
  var fig = $('figura'), fx2 = fig.getContext('2d'), au = $('auto'), ax = au.getContext('2d');
  var P = { g: GENTE[0], t: 0, giro: 0, baile: true };
  $('caras').innerHTML = GENTE.map(function (g, i) { return '<button type="button" data-i="' + i + '" aria-label="' + g[1] + '" aria-pressed="false"><i style="--n:' + i + '"></i></button>'; }).join('') + '<span aria-hidden="true">?</span>';
  function elige(i) {
    var g = GENTE[i]; P.g = g; P.t = 0; P.giro = 0; P.baile = true;
    $('caras').querySelectorAll('button').forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
    $('p-nombre').textContent = g[1]; $('p-especie').textContent = T2(g[2]); $('p-cita').textContent = T2(g[3]);
    $('p-bio').textContent = T2(g[4]); $('p-auto').textContent = T2(g[6]);
    $('b-vida').style.width = Math.round(g[7] / 150 * 100) + '%'; $('b-vel').style.width = Math.round(g[8] / 7.5 * 100) + '%';
    fig.setAttribute('aria-label', g[1] + ', ' + T2(g[2]));
    img('sprites/p_' + g[0] + '.webp'); img('sprites/a_' + g[5] + '.webp');
  }
  $('caras').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { elige(+b.dataset.i); toca('ui_move', .6); } });
  var arr = null;
  fig.addEventListener('pointerdown', function (e) { arr = { x: e.clientX, g: P.giro }; fig.setPointerCapture(e.pointerId); });
  fig.addEventListener('pointermove', function (e) { if (arr) { P.baile = false; P.giro = arr.g + (e.clientX - arr.x) / 32; } });
  ['pointerup', 'pointercancel'].forEach(function (n) { fig.addEventListener(n, function () { arr = null; }); });
  function pintaPlantel(dt) {
    P.t += dt; fx2.clearRect(0, 0, 120, 112); ax.clearRect(0, 0, 104, 76);
    var i = img('sprites/p_' + P.g[0] + '.webp'), c, r;
    if (P.baile) { var q = calma ? 0 : Math.floor(P.t * 12) % 48; c = q % 8; r = 4 + (q >> 3); }
    else { c = ((Math.round(P.giro) % 8) + 8) % 8; r = calma ? 0 : Math.floor(P.t * 5.5) % 4; }
    if (lista(i)) fx2.drawImage(i, c * CW, r * CH, CW, CH, 20, 8, CW, CH);
    var a = img('sprites/a_' + P.g[5] + '.webp');
    if (lista(a)) ax.drawImage(a, (calma ? 0 : Math.floor(P.t * 3) % 8) * 104, 0, 104, 76, 0, 0, 104, 76);
  }

  /* ================= DON BRASAS y la firma ================= */
  var br = $('brasas').getContext('2d'), tb = 0;
  function pintaBrasas(dt) {
    tb += dt; var i = img('sprites/p_brasas.webp'); br.clearRect(0, 0, 80, 96); if (!lista(i)) return;
    var q = firmo ? Math.floor(tb * 12) % 48 : -1;
    if (q >= 0 && !calma) br.drawImage(i, (q % 8) * CW, (4 + (q >> 3)) * CH, CW, CH, 0, 0, CW, CH);
    else br.drawImage(i, 0, (calma ? 0 : Math.floor(tb * 5.5) % 4) * CH, CW, CH, 0, 0, CW, CH);
  }
  var ru = $('rubrica'), rx = ru.getContext('2d'), firmo = false, tinta = 0, ult = null;
  function limpia() { ru.width = Math.round(ru.clientWidth / 3) || 1; ru.height = Math.round(ru.clientHeight / 3) || 1; rx.fillStyle = '#241017'; tinta = 0; }
  function moja(e) {
    var r = ru.getBoundingClientRect(), x = (e.clientX - r.left) / 3, y = (e.clientY - r.top) / 3;
    if (!ult) ult = [x, y];
    var n = Math.max(1, Math.ceil(Math.hypot(x - ult[0], y - ult[1])));
    for (var i = 0; i <= n; i++) rx.fillRect(Math.round(ult[0] + (x - ult[0]) * i / n), Math.round(ult[1] + (y - ult[1]) * i / n), 2, 2);
    tinta += n; ult = [x, y];
  }
  ru.addEventListener('pointerdown', function (e) { ru.setPointerCapture(e.pointerId); ru.parentNode.classList.add('firmado'); ult = null; moja(e); });
  ru.addEventListener('pointermove', function (e) { if (ult) moja(e); });
  ['pointerup', 'pointercancel'].forEach(function (n) {
    ru.addEventListener(n, function () { ult = null; if (tinta > 30 && !firmo) { firmo = true; tb = 0; $('sello').classList.add('ve'); $('borrar').hidden = false; dice(); toca('car_fine', .6); } });
  });
  $('borrar').addEventListener('click', function () { firmo = false; limpia(); ru.parentNode.classList.remove('firmado'); $('sello').classList.remove('ve'); this.hidden = true; dice(); });
  function dice() { $('dice').textContent = firmo ? L({ es: 'Un placer hacer negocios, campeón.', en: 'Pleasure doing business, champ.' }) : (lang === 'en' ? en : es)['co.devil']; }
  var anchoR = 0;
  addEventListener('resize', function () { if (ru.clientWidth !== anchoR && !firmo) { anchoR = ru.clientWidth; limpia(); } });
  limpia(); anchoR = ru.clientWidth;

  /* ================= MODOS y tráiler ================= */
  var vm = $('video-modo'), modo = 'historia', vt = $('video-trailer'), modoVe = false;
  function ponModo(m) {
    modo = m; var d = MODOS[m];
    document.querySelectorAll('.menu button').forEach(function (b) { var y = b.dataset.modo === m; b.setAttribute('aria-selected', String(y)); b.tabIndex = y ? 0 : -1; });
    $('panel').setAttribute('aria-labelledby', 'tab-' + m);
    $('modo-t').textContent = L(d.t); $('modo-d').textContent = L(d.d);
    vm.poster = A + 'video/' + m + '_' + lang + '.webp'; vm.src = A + 'video/' + m + '_' + lang + '.mp4';
    if (modoVe && !calma) { var p = vm.play(); if (p) p.catch(function () {}); }
  }
  document.querySelector('.menu').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { ponModo(b.dataset.modo); toca('ui_move', .6); } });
  document.querySelector('.menu').addEventListener('keydown', function (e) {
    var k = Object.keys(MODOS), i = k.indexOf(modo), n = { ArrowDown: 1, ArrowRight: 1, ArrowUp: 2, ArrowLeft: 2 }[e.key];
    if (n) { e.preventDefault(); ponModo(k[(i + n) % 3]); $('tab-' + modo).focus(); }
  });
  vt.controls = false;
  $('play').addEventListener('click', function () { vt.controls = true; vt.play(); vt.focus(); });
  vt.addEventListener('play', function () { $('play').hidden = true; ponMusica(); });
  ['pause', 'ended'].forEach(function (n) { vt.addEventListener(n, ponMusica); });

  /* ---------- Idioma (misma preferencia que el sitio) ---------- */
  function ponIdioma(l) {
    lang = l === 'en' ? 'en' : 'es'; var d = lang === 'en' ? en : es;
    document.documentElement.lang = lang; document.title = d['meta.title'];
    document.querySelector('meta[name=description]').content = d['meta.desc'];
    document.querySelectorAll('[data-t]').forEach(function (e) { if (d[e.dataset.t]) e.textContent = d[e.dataset.t]; });
    document.querySelectorAll('[data-ta]').forEach(function (e) { var p = e.dataset.ta.split(':'); e.setAttribute(p[0], d[p[1]]); });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    if (S.jugando) { S.jugando = false; juega(); }
    vt.src = A + 'video/trailer_' + lang + '.mp4'; $('play').hidden = false; vt.controls = false;
    $('correo').href = 'mailto:totolab2025@gmail.com?subject=' + encodeURIComponent(L({ es: 'Avísenme cuando salga ACORNFERNO', en: 'Let me know when ACORNFERNO launches' }));
    ponLugar(); pintaAlmas(); ponModo(modo); var i = GENTE.indexOf(P.g); elige(i); dice();
    try { localStorage.setItem('totolab-lang', lang); } catch (e) {}
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { ponIdioma(b.dataset.lang); toca('ui_move', .6); }); });
  var q = new URLSearchParams(location.search), pedido = q.get('lang'), guardado = null;
  if (MODOS[q.get('modo')]) modo = q.get('modo');               // enlaces desde la portada de TotoLab
  if (porId[q.get('p')]) P.g = porId[q.get('p')];
  try { guardado = localStorage.getItem('totolab-lang'); } catch (e) {}
  ponIdioma(/^(es|en)$/.test(pedido) ? pedido : guardado || ((navigator.language || 'es').toLowerCase().indexOf('es') === 0 ? 'es' : 'en'));

  /* ---------- Un solo reloj; cada parte corre solo si está a la vista ---------- */
  var ve = {};
  function mira(el, id, fn) {
    if (!('IntersectionObserver' in window)) { ve[id] = true; if (fn) fn(true); return; }
    new IntersectionObserver(function (e) { ve[id] = e[e.length - 1].isIntersecting; if (fn) fn(ve[id]); }).observe(el);
  }
  mira(lienzo, 'juego'); mira(document.querySelector('.podio').parentNode, 'plantel'); mira($('brasas'), 'brasas');
  mira(vm, 'modo', function (y) { modoVe = y; if (y && !calma) { var p = vm.play(); if (p) p.catch(function () {}); } else vm.pause(); });
  var antes = 0, listo = false;
  function cuadro(t) {
    var dt = Math.min(.05, (t - antes) / 1000 || 0); antes = t;
    if (listo && ve.juego) { paso(dt); pinta(); }
    if (ve.plantel) pintaPlantel(dt);
    if (ve.brasas) pintaBrasas(dt);
    requestAnimationFrame(cuadro);
  }
  function abre() { if (listo) return; listo = true; $('carga').classList.add('lista'); pideLugar(1); }
  Promise.all([pideLugar(0), espera(img('sprites/nogal_escopeta.webp')), espera(img('logo.webp'))]).then(abre);
  setTimeout(abre, 6000);
  requestAnimationFrame(cuadro);
})();
