/* headwarp.js — brings the original desk illustration to life without redrawing it.
   A WebGL shader warps the real pixels of her head with a depth field (face moves more than the hair outline),
   so the head reads as turning in 3D; the eyes get their own shift and she blinks.
   HeadWarp.mount(canvas, {src, mask, reduced, lookX, lookY}) -> {pointer(cx,cy), leave(), look(x,y), setReduced(b), dispose()} */
(function () {
  'use strict';
  // all coordinates are pixels of the 1536 x 1024 source picture
  var W = 1536, H = 1024;
  var HEAD = [965, 318], HEAD_R = [128, 140];   // whole head (hair + headphones)
  var FACE = [942, 360], FACE_R = [58, 40];
  var HAND = [912, 414], HAND_R = [32, 36];      // her hand on her chin stays put     // face features: move more -> parallax
  var EYE_L = [912, 376], EYE_R = [966, 370];
  var SKIN = [0.97, 0.80, 0.70];

  var VS = 'attribute vec2 p; varying vec2 v; void main(){ v = p*0.5+0.5; v.y = 1.0-v.y; gl_Position = vec4(p,0.,1.); }';
  var FS = [
    'precision highp float;',
    'varying vec2 v;',
    'uniform sampler2D img; uniform sampler2D msk;',
    'uniform vec2 turn; uniform vec2 eye; uniform float blink;',
    'uniform vec2 head, headR, face, faceR, hand, handR, eyeL, eyeR, size; uniform vec3 skin;',
    'float bump(vec2 p, vec2 c, vec2 r){ vec2 q=(p-c)/r; float d=1.0-dot(q,q); return d>0.0 ? d*d*(3.0-2.0*d) : 0.0; }',
    'float gau(vec2 p, vec2 c, vec2 r){ vec2 q=(p-c)/r; return exp(-dot(q,q)); }',
    'void main(){',
    '  vec2 p = v*size;',
    '  float w = texture2D(msk, v).r * (1.0 - 0.92*bump(p, hand, handR));',
    // depth: the whole head moves, the face in front of it moves further
    '  float depth = 0.55*bump(p, head, headR) + 0.6*bump(p, face, faceR);',
    '  vec2 off = vec2(turn.x*15.0, -turn.y*11.0) * depth * w;',
    // a little squash on the side turning away, for perspective
    '  off.x += turn.x * 2.5 * w * bump(p, head, headR) * ((p.x-head.x)/headR.x);',
    '  float gl = gau(p, eyeL, vec2(15.0,13.0)), gr = gau(p, eyeR, vec2(17.0,15.0));',
    '  off += vec2(eye.x*3.4, -eye.y*2.6) * (gl+gr) * w;',
    '  vec2 s = p - off;',
    '  vec4 c = texture2D(img, s/size);',
    // blink: lids come down over each eye
    '  if (blink > 0.01) {',
    '    for (int i=0;i<2;i++){',
    '      vec2 e = i==0 ? eyeL : eyeR; vec2 er = i==0 ? vec2(14.0,14.0) : vec2(16.0,15.0);',
    '      vec2 q = (s - e)/er;',
    '      if (abs(q.x) < 1.0 && q.y > -1.05 && q.y < 1.0) {',
    '        float edge = -1.05 + blink*2.0;',
    '        if (q.y < edge - 0.14) c = vec4(skin, 1.0);',
    '        else if (q.y < edge + 0.06 && abs(q.x) < 0.98) c = vec4(0.14,0.08,0.1,1.0);',
    '      }',
    '    }',
    '  }',
    '  gl_FragColor = c;',
    '}'
  ].join('\n');

  function mount(canvas, opts) {
    opts = opts || {};
    var gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false, preserveDrawingBuffer: !!opts.preserve });
    if (!gl) throw new Error('no webgl');
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
    var prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog); gl.useProgram(prog);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ['img', 'msk', 'turn', 'eye', 'blink', 'head', 'headR', 'face', 'faceR', 'hand', 'handR', 'eyeL', 'eyeR', 'size', 'skin'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    gl.uniform2f(U.head, HEAD[0], HEAD[1]); gl.uniform2f(U.headR, HEAD_R[0], HEAD_R[1]);
    gl.uniform2f(U.face, FACE[0], FACE[1]); gl.uniform2f(U.faceR, FACE_R[0], FACE_R[1]);
    gl.uniform2f(U.hand, HAND[0], HAND[1]); gl.uniform2f(U.handR, HAND_R[0], HAND_R[1]);
    gl.uniform2f(U.eyeL, EYE_L[0], EYE_L[1]); gl.uniform2f(U.eyeR, EYE_R[0], EYE_R[1]);
    gl.uniform2f(U.size, W, H); gl.uniform3f(U.skin, SKIN[0], SKIN[1], SKIN[2]);
    gl.uniform1i(U.img, 0); gl.uniform1i(U.msk, 1);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

    var ready = 0, dead = false;
    function texture(unit, url) {
      var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); });
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      var im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = function () { if (dead) return; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); ready++; kick(); if (ready === 2 && opts.onReady) opts.onReady(); };
      im.onerror = function () { if (opts.onError) opts.onError(); };
      im.src = url;
      return t;
    }
    var tImg = texture(0, opts.src), tMsk = texture(1, opts.mask);

    // ---------- gaze ----------
    var reduced = !!opts.reduced, ndc = null, def = (opts.lookX != null || opts.lookY != null) ? { x: opts.lookX || 0, y: opts.lookY || 0 } : null;
    var cur = { x: 0, y: 0, ex: 0, ey: 0, tx: 0 }, blinkAt = 2, blinkT = -1, blink = 0;
    var hx = HEAD[0] / W, hy = 340 / H; // head centre in canvas fractions
    function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
    function size() {
      var w = canvas.clientWidth || 600, h = canvas.clientHeight || 400, pr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * pr); canvas.height = Math.round(h * pr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    size();

    var raf = 0, last = 0, visible = true, settled = 0;
    function frame(now) {
      raf = 0; if (dead) return;
      var dt = Math.min((now - last) / 1000, 0.05) || 0.016; last = now;
      var n = ndc || def, tx = 0, ty = 0, ex = 0, ey = 0;
      if (n && !reduced) {
        // where the cursor is, relative to her head, in canvas fractions (x right, y up)
        var dx = (n.x + 1) / 2 - hx, dy = (1 - (n.y + 1) / 2) - hy;
        tx = clamp(dx / 0.42, -1, 1); ty = clamp(-dy / 0.38, -1, 1);
        // she is drawn facing the laptop: turn less toward her back and when looking down; the eyes carry the rest
        tx *= tx > 0 ? 0.55 : 0.85; ty *= ty < 0 ? 0.55 : 1.0;
        ex = clamp(dx / 0.18, -1, 1); ey = clamp(-dy / 0.16, -1, 1);
      }
      if (Math.abs(tx - cur.tx) > 0.6 && blinkT < 0 && !reduced) blinkT = 0;
      cur.tx = tx;
      var k = reduced ? 1 : 1 - Math.exp(-dt * 5), ke = reduced ? 1 : 1 - Math.exp(-dt * 14);
      cur.x += (tx - cur.x) * k; cur.y += (ty - cur.y) * k;
      cur.ex += (ex - cur.ex) * ke; cur.ey += (ey - cur.ey) * ke;
      var s = now / 1000;
      if (!reduced) {
        if (blinkT < 0 && s > blinkAt) blinkT = 0;
        if (blinkT >= 0) {
          blinkT += dt;
          blink = blinkT < 0.07 ? blinkT / 0.07 : (blinkT < 0.17 ? 1 - (blinkT - 0.07) / 0.1 : 0);
          if (blinkT > 0.17) { blinkT = -1; blink = 0; blinkAt = s + 2.5 + Math.random() * 3.5; }
        }
      } else blink = 0;
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(U.turn, cur.x, cur.y); gl.uniform2f(U.eye, cur.ex, cur.ey); gl.uniform1f(U.blink, blink);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      var moving = Math.abs(tx - cur.x) + Math.abs(ty - cur.y) + Math.abs(ex - cur.ex) > 0.002 || blink > 0;
      settled = moving ? 0 : settled + dt;
      // keep running while moving, and slowly while idle so blinks happen
      if (!reduced && visible) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    kick();
    var ro = window.ResizeObserver ? new ResizeObserver(function () { size(); kick(); }) : null; if (ro) ro.observe(canvas);
    var io = window.IntersectionObserver ? new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) kick(); }) : null; if (io) io.observe(canvas);

    return {
      pointer: function (cx, cy) {
        if (reduced) return;
        var r = canvas.getBoundingClientRect(); if (!r.width) return;
        ndc = { x: ((cx - r.left) / r.width) * 2 - 1, y: -(((cy - r.top) / r.height) * 2 - 1) }; kick();
      },
      leave: function () { ndc = null; kick(); },
      look: function (x, y) { ndc = { x: x, y: y }; kick(); },
      setReduced: function (b) { reduced = !!b; ndc = null; kick(); },
      dispose: function () {
        dead = true; if (raf) cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (io) io.disconnect();
        gl.deleteTexture(tImg); gl.deleteTexture(tMsk); gl.deleteProgram(prog); gl.deleteBuffer(buf);
      }
    };
  }
  window.HeadWarp = { mount: mount };
})();
