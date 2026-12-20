/* Jigsaw engine for the portfolio "Life beyond computers" section.
   Jigsaw.mount(el, opts) -> { setPieces(n), setArt(a), newCut(), hint(on), reset(), destroy() }
   opts: art ('hills' | 'bloom' | 'night' | image URL), pieces (12 | 24 | 48), stamp (bool),
         onProgress(placed, total), onDone(seconds)                                         */
(function () {
  var GRIDS = { 6: [3, 2], 12: [4, 3], 24: [6, 4], 48: [8, 6], 70: [10, 7] };

  function rng(seed) { var s = seed >>> 0 || 1; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  /* ---------- stand-in paintings, drawn in code ---------- */
  function brush(ctx, w, h, r, n, cols, len, wid, alpha) {
    ctx.lineCap = 'round';
    for (var i = 0; i < n; i++) {
      var x = r() * w, y = r() * h, a = (r() - 0.5) * 0.6, l = len * (0.5 + r());
      ctx.strokeStyle = cols[Math.floor(r() * cols.length)]; ctx.globalAlpha = alpha * (0.5 + r() * 0.5); ctx.lineWidth = wid * (0.5 + r());
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  var ART = {
    hills: function (ctx, w, h) {
      var r = rng(7), g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#F3B27A'); g.addColorStop(0.45, '#F7D9A8'); g.addColorStop(0.62, '#E9C79A'); g.addColorStop(1, '#6E7F3F');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#FFF1D6'; ctx.beginPath(); ctx.arc(w * 0.7, h * 0.32, h * 0.09, 0, 7); ctx.fill();
      brush(ctx, w, h * 0.55, r, 260, ['#F6C38E', '#F2A86E', '#FBE3B8', '#E8957A'], w * 0.08, h * 0.012, 0.35);
      var layers = [['#9AA65A', 0.58], ['#6F8440', 0.68], ['#4E6B34', 0.8], ['#38512A', 0.92]];
      layers.forEach(function (L, k) {
        ctx.fillStyle = L[0]; ctx.beginPath(); ctx.moveTo(0, h);
        for (var x = 0; x <= w; x += w / 40) ctx.lineTo(x, h * L[1] + Math.sin(x / w * (3 + k) + k) * h * 0.05);
        ctx.lineTo(w, h); ctx.fill();
        brush(ctx, w, h, r, 120, [L[0], '#2F4424', '#B5B96A'], w * 0.03, h * 0.01, 0.25);
      });
    },
    bloom: function (ctx, w, h) {
      var r = rng(11); ctx.fillStyle = '#1C1A24'; ctx.fillRect(0, 0, w, h);
      var cols = ['#E8746B', '#F2B36B', '#C79BF2', '#7AD7F0', '#F4E1C6', '#D9567A'];
      for (var i = 0; i < 26; i++) {
        var x = r() * w, y = r() * h, rad = h * (0.05 + r() * 0.16), c = cols[i % cols.length];
        var g = ctx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      for (var p = 0; p < 9; p++) {
        var cx = w * (0.15 + r() * 0.7), cy = h * (0.2 + r() * 0.6), pr = h * (0.05 + r() * 0.06);
        ctx.fillStyle = cols[p % cols.length];
        for (var k = 0; k < 6; k++) { ctx.beginPath(); ctx.ellipse(cx + Math.cos(k) * pr, cy + Math.sin(k) * pr, pr * 0.9, pr * 0.45, k, 0, 7); ctx.globalAlpha = 0.75; ctx.fill(); }
        ctx.globalAlpha = 1; ctx.fillStyle = '#FFE9A8'; ctx.beginPath(); ctx.arc(cx, cy, pr * 0.35, 0, 7); ctx.fill();
      }
      brush(ctx, w, h, r, 300, ['#F4E1C6', '#E8746B', '#7AD7F0', '#2A2633'], w * 0.04, h * 0.008, 0.2);
    },
    night: function (ctx, w, h) {
      var r = rng(23), g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#0E1B3D'); g.addColorStop(0.55, '#24407A'); g.addColorStop(0.62, '#1B2E57'); g.addColorStop(1, '#0B1224');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for (var i = 0; i < 140; i++) { ctx.fillStyle = 'rgba(255,248,220,' + (0.3 + r() * 0.7) + ')'; ctx.beginPath(); ctx.arc(r() * w, r() * h * 0.55, r() * 1.8 + 0.4, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#FFF3C4'; ctx.beginPath(); ctx.arc(w * 0.24, h * 0.22, h * 0.07, 0, 7); ctx.fill();
      ctx.fillStyle = '#0E1B3D'; ctx.beginPath(); ctx.arc(w * 0.255, h * 0.205, h * 0.062, 0, 7); ctx.fill();
      ctx.fillStyle = '#0A1430'; ctx.beginPath(); ctx.moveTo(0, h * 0.6);
      for (var x = 0; x <= w; x += w / 30) ctx.lineTo(x, h * 0.6 - Math.abs(Math.sin(x / w * 9)) * h * 0.08 - r() * h * 0.02);
      ctx.lineTo(w, h * 0.62); ctx.lineTo(0, h * 0.62); ctx.fill();
      for (var y = h * 0.64; y < h; y += h * 0.02) { ctx.strokeStyle = 'rgba(255,243,196,' + (0.25 * (1 - (y - h * 0.64) / (h * 0.36))) + ')'; ctx.lineWidth = 2; ctx.beginPath(); var cx = w * 0.24 + (r() - 0.5) * 20; ctx.moveTo(cx - w * 0.05 * r(), y); ctx.lineTo(cx + w * 0.05 * r(), y); ctx.stroke(); }
      brush(ctx, w, h, r, 200, ['#3D5FA8', '#1B2E57', '#7AD7F0', '#122045'], w * 0.05, h * 0.008, 0.25);
    }
  };

  /* ---------- piece outline ---------- */
  function edge(ctx, x0, y0, x1, y1, s, t) {
    if (!s) { ctx.lineTo(x1, y1); return; }
    var dx = x1 - x0, dy = y1 - y0, nx = -dy, ny = dx, L = Math.hypot(dx, dy); nx = nx / L * t * s; ny = ny / L * t * s;
    function P(a, b) { return [x0 + dx * a + nx * b, y0 + dy * a + ny * b]; }
    var p;
    p = P(0.35, 0); ctx.lineTo(p[0], p[1]);
    var c1 = P(0.38, 0.35), c2 = P(0.28, 1.0), e1 = P(0.5, 1.0); ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], e1[0], e1[1]);
    var c3 = P(0.72, 1.0), c4 = P(0.62, 0.35), e2 = P(0.65, 0); ctx.bezierCurveTo(c3[0], c3[1], c4[0], c4[1], e2[0], e2[1]);
    ctx.lineTo(x1, y1);
  }
  function piecePath(ctx, x, y, w, h, t, e) { // e: [top, right, bottom, left] in {-1,0,1}, +1 = tab outward
    ctx.beginPath(); ctx.moveTo(x, y);
    edge(ctx, x, y, x + w, y, -e[0], t);
    edge(ctx, x + w, y, x + w, y + h, -e[1], t);
    edge(ctx, x + w, y + h, x, y + h, -e[2], t);
    edge(ctx, x, y + h, x, y, -e[3], t);
    ctx.closePath();
  }

  function stampPath(ctx, x, y, w, h, r) {
    ctx.beginPath(); var n, i, step;
    n = Math.max(4, Math.round(w / (r * 2.6))); step = w / n; ctx.moveTo(x, y);
    for (i = 0; i < n; i++) ctx.arc(x + step * (i + 0.5), y, r, Math.PI, 0, true);
    n = Math.max(4, Math.round(h / (r * 2.6))); step = h / n;
    for (i = 0; i < n; i++) ctx.arc(x + w, y + step * (i + 0.5), r, -Math.PI / 2, Math.PI / 2, true);
    n = Math.max(4, Math.round(w / (r * 2.6))); step = w / n;
    for (i = n - 1; i >= 0; i--) ctx.arc(x + step * (i + 0.5), y + h, r, 0, Math.PI, true);
    n = Math.max(4, Math.round(h / (r * 2.6))); step = h / n;
    for (i = n - 1; i >= 0; i--) ctx.arc(x, y + step * (i + 0.5), r, Math.PI / 2, -Math.PI / 2, true);
    ctx.closePath();
  }

  function mount(el, opts) {
    opts = opts || {};
    var st = { n: GRIDS[opts.pieces] ? opts.pieces : 12, art: opts.art || 'hills', seed: 1, hint: false, done: false, t0: 0, placed: 0, pieces: [], img: null };
    el.style.position = el.style.position || 'relative'; el.style.touchAction = 'none'; el.style.userSelect = 'none';
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var bg = document.createElement('canvas'); bg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    el.appendChild(bg);
    var layer = document.createElement('div'); layer.style.cssText = 'position:absolute;inset:0'; el.appendChild(layer);
    var src = document.createElement('canvas'), G = {};

    function geom() {
      var W = el.clientWidth, H = el.clientHeight, pad = opts.stamp ? 22 : 0;
      var g = GRIDS[st.n], aspect = 4 / 3;
      var pw = Math.min((W - pad * 2) * (W > 700 ? 0.56 : 0.78), (H - pad * 2) * 0.72 * aspect), ph = pw / aspect;
      G = { W: W, H: H, pad: pad, cols: g[0], rows: g[1], pw: pw, ph: ph, x: (W - pw) / 2, y: (H - ph) / 2 + (W > 700 ? 0 : -H * 0.12) };
      G.cw = pw / G.cols; G.ch = ph / G.rows; G.t = Math.min(G.cw, G.ch) * 0.22;
    }
    function paintSource(cb) {
      src.width = Math.round(G.pw * dpr); src.height = Math.round(G.ph * dpr);
      var c = src.getContext('2d');
      if (ART[st.art]) { c.save(); c.scale(dpr, dpr); ART[st.art](c, G.pw, G.ph); c.restore(); cb(); return; }
      var im = st.img && st.img.src === st.art ? st.img : new Image(); st.img = im;
      function drawIm() { var s = Math.max(src.width / im.width, src.height / im.height), w = im.width * s, h = im.height * s; c.drawImage(im, (src.width - w) / 2, (src.height - h) / 2, w, h); cb(); }
      if (im.complete && im.naturalWidth) drawIm(); else { im.crossOrigin = 'anonymous'; im.onload = drawIm; im.src = st.art; }
    }
    function drawBg() {
      bg.width = Math.round(G.W * dpr); bg.height = Math.round(G.H * dpr);
      var c = bg.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, G.W, G.H);
      if (opts.stamp) { c.fillStyle = (getComputedStyle(el).getPropertyValue('--jig-table') || '').trim() || '#050507'; stampPath(c, 10, 10, G.W - 20, G.H - 20, 7); c.fill(); }
      if (st.done) {
        var f = Math.max(14, G.pw * 0.045), gx = G.x - f, gy = G.y - f, gw = G.pw + f * 2, gh = G.ph + f * 2;
        var gr = c.createLinearGradient(gx, gy, gx + gw, gy + gh); gr.addColorStop(0, '#8A6A2C'); gr.addColorStop(0.3, '#E8C56B'); gr.addColorStop(0.55, '#A47B2E'); gr.addColorStop(0.8, '#F2D78A'); gr.addColorStop(1, '#7A5A22');
        c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 30; c.shadowOffsetY = 12; c.fillStyle = gr; c.fillRect(gx, gy, gw, gh); c.shadowColor = 'transparent';
        c.strokeStyle = 'rgba(60,40,10,0.6)'; c.lineWidth = 2; c.strokeRect(gx + f * 0.35, gy + f * 0.35, gw - f * 0.7, gh - f * 0.7);
        c.drawImage(src, G.x, G.y, G.pw, G.ph);
        return;
      }
      c.strokeStyle = (getComputedStyle(el).getPropertyValue('--jig-line') || '').trim() || 'rgba(231,233,236,0.18)'; c.lineWidth = 1; c.strokeRect(G.x - 18, G.y - 18, G.pw + 36, G.ph + 36);
      if (st.hint) { c.globalAlpha = 0.22; c.drawImage(src, G.x, G.y, G.pw, G.ph); c.globalAlpha = 1; }
      c.setLineDash([3, 4]); c.strokeStyle = (getComputedStyle(el).getPropertyValue('--jig-dash') || '').trim() || 'rgba(231,233,236,0.32)';
      st.pieces.forEach(function (p) { piecePath(c, G.x + p.c * G.cw, G.y + p.r * G.ch, G.cw, G.ch, G.t, p.e); c.stroke(); });
      c.setLineDash([]);
    }
    function build() {
      layer.innerHTML = ''; st.pieces = []; st.placed = 0; st.done = false; st.t0 = 0;
      var r = rng(st.seed * 977 + st.n), H = [], V = [], i, j;
      for (i = 0; i < G.rows; i++) { H[i] = []; for (j = 0; j < G.cols; j++) H[i][j] = r() < 0.5 ? 1 : -1; } // right edge of (i,j)
      for (i = 0; i < G.rows; i++) { V[i] = []; for (j = 0; j < G.cols; j++) V[i][j] = r() < 0.5 ? 1 : -1; } // bottom edge of (i,j)
      var t = G.t, z = 1;
      for (i = 0; i < G.rows; i++) for (j = 0; j < G.cols; j++) {
        var e = [i === 0 ? 0 : -V[i - 1][j], j === G.cols - 1 ? 0 : H[i][j], i === G.rows - 1 ? 0 : V[i][j], j === 0 ? 0 : -H[i][j - 1]];
        var cv = document.createElement('canvas'), w = G.cw + t * 2, h = G.ch + t * 2;
        cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
        cv.style.cssText = 'position:absolute;width:' + w + 'px;height:' + h + 'px;cursor:grab;filter:drop-shadow(0 6px 10px rgba(0,0,0,0.45));transition:filter 200ms';
        var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
        piecePath(c, t, t, G.cw, G.ch, t, e); c.save(); c.clip();
        c.drawImage(src, (j * G.cw - t) * dpr, (i * G.ch - t) * dpr, w * dpr, h * dpr, 0, 0, w, h); c.restore();
        c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1; c.stroke();
        var p = { r: i, c: j, e: e, el: cv, x: 0, y: 0, ok: false, tx: G.x + j * G.cw - t, ty: G.y + i * G.ch - t };
        // scatter around the board, outside the target where there is room
        var side = r(), sx, sy, mW = G.x - G.pad - 20, mH = G.y - G.pad - 20;
        if (mW > w * 0.8 && side < 0.8) { sx = side < 0.4 ? G.pad + 10 + r() * Math.max(1, mW - w) : G.x + G.pw + 30 + r() * Math.max(1, mW - w); sy = G.pad + 10 + r() * Math.max(1, G.H - G.pad * 2 - h - 20); }
        else { sx = G.pad + 10 + r() * Math.max(1, G.W - G.pad * 2 - w - 20); sy = side < 0.9 && mH > h * 0.6 ? G.pad + 6 + r() * Math.max(1, mH - h * 0.4) : G.y + G.ph + 24 + r() * Math.max(1, G.H - G.y - G.ph - h - G.pad - 24); }
        sx = Math.max(G.pad + 6, Math.min(G.W - G.pad - w - 6, sx)); sy = Math.max(G.pad + 6, Math.min(G.H - G.pad - h - 6, sy));
        p.x = sx; p.y = sy; cv.style.left = sx + 'px'; cv.style.top = sy + 'px'; cv.style.zIndex = z++;
        drag(p); layer.appendChild(cv); st.pieces.push(p);
      }
      drawBg(); if (opts.onProgress) opts.onProgress(0, st.pieces.length);
    }
    var top = 1000;
    function drag(p) {
      p.el.addEventListener('pointerdown', function (ev) {
        if (p.ok || st.done) return; ev.preventDefault(); if (!st.t0) st.t0 = Date.now();
        p.el.setPointerCapture(ev.pointerId); p.el.style.zIndex = ++top; p.el.style.cursor = 'grabbing'; p.el.style.filter = 'drop-shadow(0 14px 18px rgba(0,0,0,0.55))';
        var ox = ev.clientX - p.x, oy = ev.clientY - p.y;
        function mv(e) { p.x = e.clientX - ox; p.y = e.clientY - oy; p.el.style.left = p.x + 'px'; p.el.style.top = p.y + 'px'; }
        function up() {
          p.el.removeEventListener('pointermove', mv); p.el.removeEventListener('pointerup', up); p.el.removeEventListener('pointercancel', up);
          p.el.style.cursor = 'grab'; p.el.style.filter = 'drop-shadow(0 6px 10px rgba(0,0,0,0.45))';
          if (Math.hypot(p.x - p.tx, p.y - p.ty) < Math.max(14, G.cw * 0.22)) snap(p);
        }
        p.el.addEventListener('pointermove', mv); p.el.addEventListener('pointerup', up); p.el.addEventListener('pointercancel', up);
      });
    }
    function snap(p) {
      p.ok = true; p.x = p.tx; p.y = p.ty; p.el.style.transition = 'left 120ms, top 120ms, filter 200ms';
      p.el.style.left = p.x + 'px'; p.el.style.top = p.y + 'px'; p.el.style.zIndex = 1; p.el.style.cursor = 'default'; p.el.style.filter = 'none';
      st.placed++; if (opts.onProgress) opts.onProgress(st.placed, st.pieces.length);
      if (st.placed === st.pieces.length) finish();
    }
    function finish() {
      st.done = true; var secs = st.t0 ? Math.round((Date.now() - st.t0) / 1000) : 0;
      setTimeout(function () { layer.innerHTML = ''; drawBg(); if (opts.onDone) opts.onDone(secs); }, 260);
    }
    function start() { geom(); paintSource(build); }
    var ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(function () { if (Math.abs(el.clientWidth - G.W) > 2 || Math.abs(el.clientHeight - G.H) > 2) start(); }) : null;
    if (ro) ro.observe(el);
    start();
    return {
      setPieces: function (n) { if (GRIDS[n]) { st.n = n; start(); } },
      setArt: function (a) { st.art = a; start(); },
      newCut: function () { st.seed++; start(); },
      hint: function (on) { st.hint = !!on; drawBg(); },
      reset: function () { start(); },
      solve: function () { st.pieces.forEach(function (p) { if (!p.ok) snap(p); }); },
      destroy: function () { if (ro) ro.disconnect(); el.innerHTML = ''; }
    };
  }
  function paint(cv, art) {
    var w = cv.clientWidth || cv.width, h = cv.clientHeight || cv.height, d = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(w * d); cv.height = Math.round(h * d); var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
    if (ART[art]) { ART[art](c, w, h); return; }
    var im = new Image(); im.onload = function () { var s = Math.max(w / im.width, h / im.height); c.drawImage(im, (w - im.width * s) / 2, (h - im.height * s) / 2, im.width * s, im.height * s); }; im.src = art;
  }
  window.Jigsaw = { mount: mount, paint: paint, arts: Object.keys(ART) };
})();
