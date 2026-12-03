/* 오늘도 멍멍냥냥: the app's own drawing and behaviour code, playing on the project page */
(() => {
  const box = document.querySelector('.mny-play'); if (!box || !window.Clay || !window.Brain) return;
  const cv = box.querySelector('canvas'), g = cv.getContext('2d'), say = box.querySelector('.mny-say');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 1000, H = 560, R = 1, U = 6, clay = true, last = 0, seen = false, prev = '', hush, hearts = [], dots = [], fx = 0, wake = 0;
  const b = new Brain({ w: W, houseX: 190, x: 620, size: 216, until: 2 });
  function size() {
    const w = box.querySelector('.mny-cv').clientWidth; R = Math.min(2, devicePixelRatio || 1);
    W = w < 560 ? 620 : 1000; H = w < 560 ? 620 : 560; b.size = w < 560 ? 190 : 216; U = b.size / 36;
    cv.width = w * R; cv.height = w * H / W * R; cv.style.height = w * H / W + 'px';
    b.resize(W); b.houseX = w < 560 ? 170 : 200; kick();
  }
  const floor = () => H - 46;
  const talk = t => { say.textContent = t; say.classList.add('on'); clearTimeout(hush); hush = setTimeout(() => say.classList.remove('on'), 2600); };
  const front = () => !['walk', 'run', 'goHome', 'eat'].includes(b.state);
  function draw(t) {
    const k = cv.width / W; g.setTransform(k, 0, 0, k, 0, 0); g.imageSmoothingQuality = 'high';
    g.fillStyle = '#a9cfe3'; g.fillRect(0, 0, W, H); g.fillStyle = '#fbfaf7'; g.fillRect(0, floor() - 14, W, H);
    g.save(); g.translate(b.houseX - 28 * U, floor() - 68 * U); g.scale(U / 10, U / 10);
    if (clay) Clay.house(g, { roof: 'red', nap: b.state === 'nap', t, name: '', fluffy: b.fluffyT > 0 });
    else { g.imageSmoothingEnabled = false; g.drawImage(Pixel.houseCanvas('red', b.state === 'nap', t), 0, 0, 580, 680); g.imageSmoothingEnabled = true; }
    g.restore();
    g.fillStyle = '#5b4033'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = Math.round(3.6 * U) + 'px Mona8x12,sans-serif'; g.fillText('우리집', b.houseX, floor() - 36 * U);
    const st = b.state, run = st === 'run', mv = run || st === 'walk' || st === 'goHome', dir = front() ? 1 : b.dir;
    if (st !== 'nap') {
      g.save(); g.translate(b.x - (dir > 0 ? 21 : 25) * U, floor() - 36 * U - b.alt);
      if (dir < 0) { g.translate(46 * U, 0); g.scale(-1, 1); }
      if (clay) {
        // drawn aside first: its soft shadows are painted only onto the pet, never onto the scene
        const o = draw.c || (draw.c = document.createElement('canvas')), z = U * k / 10; o.width = 460 * z; o.height = 400 * z;
        const q = o.getContext('2d'); q.imageSmoothingQuality = 'high'; q.setTransform(z, 0, 0, z, 0, 0);
        Clay.draw(q, { t, side: !front(), walk: mv ? t * (run ? 13 : 8) : null, run, sit: st === 'sit', pet: st === 'pet', eat: st === 'eat', shake: st === 'shake', fluffy: b.fluffyT > 0 && b.bathT <= 0, foam: b.foam, shut: st === 'pet' || st === 'shake' || t % 4.3 < .14 });
        g.drawImage(o, 0, 0, 46 * U, 40 * U);
      } else {
        const f = n => Math.floor(t * n) % 2, o = mv ? { walk: Math.floor(t * (run ? 13 : 8)) % 4 } : st === 'eat' ? { eat: 1, nod: f(6) } : { front: 1 };
        if (st === 'sit') o.sit = 1; if (st === 'pet' || st === 'shake') o.shut = 1; o.wag = f(3);
        if (b.fluffyT > 0) o.fluffy = 1; if (b.bathT > 0) { o.foam = Math.round(b.foam * 8) / 8; o.ph = Math.floor(t * 4) % 5; }
        g.imageSmoothingEnabled = false; g.drawImage(Pixel.dog(o), 0, 0, 46 * U, 38 * U); g.imageSmoothingEnabled = true;
      }
      g.restore();
    }
    const img = (c, x, y, w, h, a = 0, sx = 1) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(sx, 1); g.imageSmoothingEnabled = clay; g.drawImage(c, -w / 2, -h / 2, w, h); g.restore(); };
    if (b.snack) { const c = clay ? Clay.snack(b.snack.kind, b.snack.bites) : Pixel.snack(b.snack.kind, b.snack.bites), w = 14 * U, h = w * c.height / c.width; img(c, b.snack.x, floor() - b.snack.y - h / 2, w, h, 0, b.dir > 0 ? 1 : -1); }
    if (b.ball) { const c = draw.k && draw.s === clay ? draw.k : (draw.s = clay, draw.k = clay ? Clay.carrot() : Pixel.carrot()), held = b.ballPhase === 'carry'; img(c, held ? b.x + b.dir * 16.5 * U : b.ball.x, held ? floor() - 15.5 * U : floor() - b.ball.y - 4.5 * U, 16 * U, 9 * U, held ? -Math.PI / 2 : b.ball.y > 4 ? t * 9 : 0); }
    dots = dots.filter(d => (d.a -= .014) > 0); dots.forEach(d => { d.y += d.v; d.x += d.h; g.globalAlpha = Math.min(1, d.a * 1.6); g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); if (d.drop) { g.fillStyle = '#7fc0ea'; g.fill(); } else { g.fillStyle = 'rgba(255,255,255,.3)'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.4; g.stroke(); } });
    hearts = hearts.filter(h => (h.a -= .016) > 0); hearts.forEach(h => { h.y -= 1.2; g.globalAlpha = h.a; const c = h.c; g.imageSmoothingEnabled = clay; g.drawImage(c, h.x, h.y, 34, 34 * c.height / c.width); }); g.globalAlpha = 1;
    say.style.left = Math.max(12, Math.min(88, (st === 'nap' ? b.houseX : b.x) / W * 100)) + '%'; say.style.top = (st === 'nap' ? floor() - 70 * U : floor() - 39 * U) / H * 100 + '%';
  }
  function frame(n) {
    if (!seen) return; requestAnimationFrame(frame);
    const dt = (n - last) / 1000; if (dt < 1 / 31) return; last = n;
    if (reduce && n > wake && b.state === 'idle') return;
    if (reduce && b.state === 'walk') b.set('idle', 999);
    b.quiet = Math.min(b.quiet, 30); b.step(Math.min(dt, .1)); const t = n / 1000;
    if (b.state !== prev) {
      if (b.state === 'eat' && b.snack) talk({ carrot: '아삭아삭!', sweetpotato: '달콤해!', cabbage: '와삭와삭!', gum: '쫀득쫀득, 양치 끝!' }[b.snack.kind]);
      if (b.state === 'bath') talk('보글보글~'); if (prev === 'shake') talk('뽀송뽀송!'); prev = b.state;
    }
    if ((fx += dt) > .12) { fx = 0; const r = () => b.x + (Math.random() - .5) * 34 * U;
      if (b.state === 'pet') hearts.push({ x: r(), y: floor() - 34 * U, a: 1, c: clay ? Clay.heart() : Pixel.heart() });
      if (b.state === 'bath') dots.push({ x: r(), y: floor() - (8 + Math.random() * 24) * U, r: 4 + Math.random() * 12, v: -1.3, h: (Math.random() - .5), a: 1 });
      if (b.state === 'shake') for (let i = 0; i < 3; i++) dots.push({ x: r(), y: floor() - (12 + Math.random() * 18) * U, r: 3.5, v: 2.4, h: (Math.random() - .5) * 5, a: .6, drop: 1 }); }
    draw(t);
  }
  const kick = () => { draw(performance.now() / 1000); };
  const ACT = { snack: v => b.giveSnack(v) || talk('목욕 끝나고 먹을래!'), ball: () => b.throwBall(W * .55, 260, (Math.random() < .5 ? -1 : 1) * 320, 260), bath: () => b.startBath(), nap: () => b.state === 'nap' ? b.touch() : b.bathT > 0 || b.goHome(), style: v => { clay = v === 'clay'; box.querySelectorAll('[data-a=style]').forEach(e => e.setAttribute('aria-pressed', e.dataset.v === v)); kick(); } };
  box.addEventListener('click', e => { const t = e.target.closest('[data-a]'); if (!t) return; wake = performance.now() + 20000; ACT[t.dataset.a](t.dataset.v); });
  let mx = 0, mt = 0;
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H, n = performance.now(); b.cursorX = x;
    const on = b.state !== 'nap' && Math.abs(x - b.x) < 15 * U && y > floor() - 36 * U && y < floor(); cv.style.cursor = on ? 'grab' : ''; if (on && Math.abs(x - mx) > 1) { b.rub(Math.min(.08, (n - mt) / 1000)); wake = n + 4000; } else if (!on) b.rubStop(); mx = x; mt = n; });
  new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !seen) { seen = true; last = performance.now(); requestAnimationFrame(frame); } else if (!v) seen = false; }).observe(box);
  addEventListener('resize', size);
  const font = new FontFace('Mona8x12', 'url(assets/project/meongnyang/demo/Mona8x12.woff2)'); font.load().then(f => { document.fonts.add(f); kick(); }).catch(() => {});
  box.classList.add('ready'); size();
})();
