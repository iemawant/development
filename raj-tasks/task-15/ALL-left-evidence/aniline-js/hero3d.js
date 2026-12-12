/* ==========================================================================
   GRAIN STUDIO — the signature interaction.
   A dependency-free relief renderer: each hide is procedurally drawn to a
   texture canvas, converted to a height field, lit with a real normal pass,
   then mapped onto a subdivided plane that can be rotated in 3D.
   No WebGL, no libraries — ~9KB of projection math.
   ========================================================================== */
window.GRAIN_STUDIO = (() => {
  /* ------------------------------------------------------------- rand ---- */
  const mulberry32 = a => () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };

  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const lerp = (a, b, t) => a + (b - a) * t;

  /* roundRect is not in every 2026 engine yet — tiny polyfill */
  if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      const rr = Math.min(r, w / 2, h / 2);
      this.moveTo(x + rr, y);
      this.arcTo(x + w, y, x + w, y + h, rr);
      this.arcTo(x + w, y + h, x, y + h, rr);
      this.arcTo(x, y + h, x, y, rr);
      this.arcTo(x, y, x + w, y, rr);
      this.closePath();
      return this;
    };
  }

  /* ----------------------------------------------------------- canvas ---- */
  const canvas = document.getElementById('stage-canvas');
  const frame  = document.getElementById('stage-frame');
  if (!canvas || !frame) return null;

  const ctx = canvas.getContext('2d', { alpha: true });
  const nameEl = document.getElementById('stage-name');
  const specEl = document.getElementById('stage-spec');
  const loadEl = document.getElementById('stage-load');
  const hintEl = document.getElementById('stage-hint');
  const spinBtn = document.getElementById('stage-spin');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------- geometry ---- */
  const TEX_W = 512, TEX_H = 384;
  const CAM = 3, ROLL = -0.045;
  const BX = 1, BY = 0.75;                 // plane half-extents (aspect 4:3)
  let GW = 76, GH = 57;                    // height-grid segments
  let RW = 64, RH = 48;                    // lit-pass resolution
  let K = 1000, cx = 0, cy = 0;            // projection scale + centre
  let dpr = 1;

  let yaw = -0.42, pitch = 0.16, targetYaw = -0.42, targetPitch = 0.16;
  let vYaw = 0, vPitch = 0, dragging = false, lastX = 0, lastY = 0;
  let autoSpin = !reduce, lastInteract = 0, running = false, visible = true;

  /* ------------------------------------------------------------ state ---- */
  const texCache = new Map();   // slug -> { tex, lum, lit, gloss }
  let current = null;           // active entry
  let pendingKey = null;

  /* ===================================================== texture drawing == */
  function blobs(x, rnd, n, rMin, rMax, dark = .1, light = .06) {
    for (let i = 0; i < n; i++) {
      const px = rnd() * TEX_W, py = rnd() * TEX_H;
      const r = lerp(rMin, rMax, rnd());
      const g = x.createRadialGradient(px, py, 0, px, py, r);
      const up = rnd() > .5;
      const a = up ? light : dark;
      g.addColorStop(0, `rgba(${up ? '255,240,220' : '24,12,4'},${a})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g;
      x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill();
    }
  }

  function walk(x, rnd, n, opts) {
    const { dark = .07, light = .04, wMin = 1, wMax = 2.4, step = 12, horiz = true } = opts || {};
    for (let i = 0; i < n; i++) {
      let px = rnd() * TEX_W, py = rnd() * TEX_H;
      let a = (horiz ? 0 : Math.PI / 2) + (rnd() - .5) * 1.5;
      const len = 14 + Math.floor(rnd() * 26);
      x.lineCap = 'round';
      x.beginPath(); x.moveTo(px, py);
      for (let s = 0; s < len; s++) {
        a += (rnd() - .5) * .55;
        px += Math.cos(a) * step; py += Math.sin(a) * step * .6;
        x.lineTo(px, py);
      }
      x.strokeStyle = `rgba(20,10,4,${dark})`;
      x.lineWidth = lerp(wMin, wMax, rnd());
      x.stroke();
      x.strokeStyle = `rgba(255,238,215,${light})`;
      x.lineWidth = lerp(wMin, wMax, rnd()) * .7;
      x.save(); x.translate(1.4, 1.6); x.stroke(); x.restore();
    }
  }

  function speckle(x, rnd, n, a = .1, size = 1) {
    for (let i = 0; i < n; i++) {
      x.fillStyle = `rgba(24,12,4,${a * (.4 + rnd() * 1.2)})`;
      x.fillRect(rnd() * TEX_W, rnd() * TEX_H, size, size);
    }
  }

  const PATTERNS = {
    'cow-vegtan'(x, rnd) {
      blobs(x, rnd, 20, 70, 190, .13, .07);
      walk(x, rnd, 26, { dark: .055, light: .035, wMin: 1, wMax: 2.6, step: 14 });
      // belly wrinkles — concentric arcs in the lower third
      for (let i = 0; i < 9; i++) {
        const px = rnd() * TEX_W, py = TEX_H * (.6 + rnd() * .38), r = 40 + rnd() * 90;
        x.beginPath(); x.arc(px, py, r, Math.PI * 1.1, Math.PI * 1.9);
        x.strokeStyle = `rgba(20,10,4,${.05 + rnd() * .05})`; x.lineWidth = 1.4 + rnd() * 1.6; x.stroke();
        x.beginPath(); x.arc(px + 1.5, py + 2, r, Math.PI * 1.1, Math.PI * 1.9);
        x.strokeStyle = 'rgba(255,236,210,.035)'; x.lineWidth = 1; x.stroke();
      }
      speckle(x, rnd, 1500, .09);
    },
    'cow-aniline'(x, rnd) {
      blobs(x, rnd, 12, 90, 220, .07, .05);
      walk(x, rnd, 12, { dark: .03, light: .028, wMin: 1, wMax: 2, step: 16 });
      speckle(x, rnd, 3200, .07, 1);
    },
    'goat'(x, rnd) {
      blobs(x, rnd, 12, 80, 190, .08, .05);
      const step = 7.5;
      for (let gy = -step; gy < TEX_H + step; gy += step) {
        for (let gx = -step; gx < TEX_W + step; gx += step) {
          const px = gx + (rnd() - .5) * step;
          const py = gy + (rnd() - .5) * step;
          const r = 3.1 + rnd() * 1.7;
          x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2);
          x.fillStyle = `rgba(24,12,4,${.05 + rnd() * .05})`; x.fill();
          x.beginPath(); x.arc(px - r * .3, py - r * .3, r * .72, Math.PI * .9, Math.PI * 2.1);
          x.strokeStyle = `rgba(255,238,215,${.05 + rnd() * .04})`; x.lineWidth = 1.1; x.stroke();
        }
      }
      walk(x, rnd, 8, { dark: .045, light: .03, wMin: .8, wMax: 1.6, step: 18 });
      speckle(x, rnd, 900, .07);
    },
    'sheep'(x, rnd) {
      blobs(x, rnd, 14, 90, 240, .05, .06);
      // soft drape folds
      for (let i = 0; i < 7; i++) {
        const px = rnd() * TEX_W, py = rnd() * TEX_H, r = 90 + rnd() * 150;
        x.beginPath(); x.arc(px, py, r, Math.PI * .95, Math.PI * 2.05);
        x.strokeStyle = `rgba(30,18,10,${.035 + rnd() * .03})`; x.lineWidth = 6 + rnd() * 14; x.stroke();
        x.beginPath(); x.arc(px - 3, py - 4, r, Math.PI * .95, Math.PI * 2.05);
        x.strokeStyle = 'rgba(255,244,228,.05)'; x.lineWidth = 3; x.stroke();
      }
      speckle(x, rnd, 2600, .04);
    },
    'ostrich'(x, rnd) {
      blobs(x, rnd, 14, 70, 170, .1, .07);
      const sx = 22, sy = 27;
      for (let gy = 12; gy < TEX_H; gy += sy) {
        for (let gx = 10; gx < TEX_W; gx += sx) {
          const px = gx + (rnd() - .5) * 7, py = gy + (rnd() - .5) * 7;
          const r = 11 + rnd() * 3.6;
          // raised follicle: soft shadow ring + bright shoulder + pore
          let g = x.createRadialGradient(px, py, r * .2, px, py, r);
          g.addColorStop(0, 'rgba(20,10,4,.20)');
          g.addColorStop(.45, 'rgba(255,240,218,.07)');
          g.addColorStop(1, 'rgba(0,0,0,0)');
          x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill();
          x.beginPath(); x.arc(px - r * .34, py - r * .34, r * .78, Math.PI * 1.05, Math.PI * 2);
          x.strokeStyle = `rgba(255,240,214,${.09 + rnd() * .05})`; x.lineWidth = 1.8; x.stroke();
          x.beginPath(); x.arc(px, py, r * .22, 0, Math.PI * 2);
          x.fillStyle = 'rgba(28,14,6,.4)'; x.fill();
        }
      }
      speckle(x, rnd, 700, .05);
    },
    'buffalo'(x, rnd) {
      blobs(x, rnd, 18, 80, 200, .16, .06);
      walk(x, rnd, 40, { dark: .085, light: .04, wMin: 1.6, wMax: 3.6, step: 11, horiz: false });
      for (let i = 0; i < 7; i++) {   // scars
        let px = rnd() * TEX_W, py = rnd() * TEX_H;
        const a = (rnd() - .5) * .8 + (rnd() > .5 ? 0 : Math.PI / 2);
        x.beginPath(); x.moveTo(px, py);
        for (let s = 0; s < 40; s++) { px += Math.cos(a) * 12; py += Math.sin(a) * 12; x.lineTo(px, py); }
        x.strokeStyle = `rgba(16,8,2,${.12 + rnd() * .1})`; x.lineWidth = 2.4 + rnd() * 2; x.stroke();
        x.strokeStyle = 'rgba(255,235,205,.05)'; x.lineWidth = 1.2; x.stroke();
      }
      speckle(x, rnd, 2200, .11);
    },
    'croc'(x, rnd) {
      blobs(x, rnd, 12, 90, 200, .12, .07);
      const sx = 25, sy = 17;
      for (let gy = -6, row = 0; gy < TEX_H + sy; gy += sy, row++) {
        for (let gx = (row % 2 ? -sx / 2 : -sx) + 8; gx < TEX_W + sx; gx += sx) {
          const px = gx + (rnd() - .5) * 2.4, py = gy + (rnd() - .5) * 2.4;
          const w = sx - 4 + rnd() * 2, h = sy - 3 + rnd() * 2;
          const g = x.createLinearGradient(px, py, px + w * .4, py + h);
          g.addColorStop(0, 'rgba(255,242,222,.13)');
          g.addColorStop(.5, 'rgba(220,190,150,.04)');
          g.addColorStop(1, 'rgba(20,10,4,.16)');
          x.fillStyle = g;
          x.beginPath();
          x.roundRect(px, py, w, h, 3.5); x.fill();
          x.strokeStyle = 'rgba(18,9,3,.3)'; x.lineWidth = 1.2; x.stroke();
        }
      }
      // hornback ridge
      x.fillStyle = 'rgba(24,12,4,.12)';
      for (let i = 0; i < 5; i++) {
        const px = TEX_W * (.34 + i * .08), py = TEX_H * .78;
        x.beginPath(); x.ellipse(px, py, 26, 12, 0, 0, Math.PI * 2); x.fill();
        x.strokeStyle = 'rgba(255,240,214,.07)'; x.lineWidth = 2; x.stroke();
      }
      speckle(x, rnd, 400, .05);
    },
    'deer'(x, rnd) {
      blobs(x, rnd, 12, 90, 220, .06, .06);
      // fine nap — short parallel strokes, high frequency
      for (let i = 0; i < 5200; i++) {
        const px = rnd() * TEX_W, py = rnd() * TEX_H;
        const a = .5 + (rnd() - .5) * .5;
        x.strokeStyle = `rgba(${rnd() > .5 ? '255,242,224' : '30,16,6'},${.02 + rnd() * .04})`;
        x.lineWidth = .9;
        x.beginPath(); x.moveTo(px, py);
        x.lineTo(px + Math.cos(a) * 3.6, py + Math.sin(a) * 3.6); x.stroke();
      }
      for (let i = 0; i < 5; i++) {
        const px = rnd() * TEX_W, py = rnd() * TEX_H, r = 80 + rnd() * 130;
        x.beginPath(); x.arc(px, py, r, Math.PI * .95, Math.PI * 2.05);
        x.strokeStyle = `rgba(30,18,10,${.04 + rnd() * .03})`; x.lineWidth = 8 + rnd() * 12; x.stroke();
      }
    }
  };

  /* ---------------------------------------------------------- finishing -- */
  function finish(x, rnd, opts = {}) {
    // vignette + edge darkening: reads as a real hide with a cut edge
    x.globalCompositeOperation = 'multiply';
    const v = x.createRadialGradient(TEX_W * .46, TEX_H * .42, TEX_W * .18, TEX_W * .5, TEX_H * .5, TEX_W * .82);
    v.addColorStop(0, 'rgba(255,255,255,1)');
    v.addColorStop(.72, 'rgba(214,192,166,1)');
    v.addColorStop(1, 'rgba(120,96,72,1)');
    x.fillStyle = v; x.fillRect(0, 0, TEX_W, TEX_H);
    const e = x.createLinearGradient(0, 0, 0, TEX_H);
    e.addColorStop(0, 'rgba(150,124,96,1)');
    e.addColorStop(.06, 'rgba(255,255,255,1)');
    e.addColorStop(.94, 'rgba(255,255,255,1)');
    e.addColorStop(1, 'rgba(140,114,88,1)');
    x.fillStyle = e; x.fillRect(0, 0, TEX_W, TEX_H);
    x.globalCompositeOperation = 'source-over';

    // saddle-stitch inset — the brand's craft signal
    if (opts.stitch !== false) {
      x.save();
      x.setLineDash([7, 6]);
      x.lineWidth = 1.6;
      x.strokeStyle = 'rgba(255,236,205,.34)';
      x.beginPath(); x.roundRect(10, 10, TEX_W - 20, TEX_H - 20, 8); x.stroke();
      x.strokeStyle = 'rgba(20,10,4,.28)'; x.lineWidth = 1;
      x.beginPath(); x.roundRect(13, 13, TEX_W - 26, TEX_H - 26, 7); x.stroke();
      x.restore();
    }

    // micro grain, written straight into the pixel buffer
    const img = x.getImageData(0, 0, TEX_W, TEX_H);
    const d = img.data;
    let seed = 0x9e3779b9 ^ Math.floor(rnd() * 4096);
    for (let i = 0; i < d.length; i += 4) {
      seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5;
      const n = ((seed & 255) - 128) * .045;
      d[i] = clamp(d[i] + n, 0, 255);
      d[i + 1] = clamp(d[i + 1] + n, 0, 255);
      d[i + 2] = clamp(d[i + 2] + n, 0, 255);
    }
    x.putImageData(img, 0, 0);
  }

  /* ----------------------------------------------------- texture factory -- */
  function buildTexture(slug, hex, patternKey) {
    const c = document.createElement('canvas');
    c.width = TEX_W; c.height = TEX_H;
    const x = c.getContext('2d');
    const rnd = mulberry32(slug.split('').reduce((a, ch) => a * 31 + ch.charCodeAt(0) | 0, 7) >>> 0);

    // base: a two-stop skin tone, never a flat fill
    const base = x.createLinearGradient(0, 0, TEX_W * .35, TEX_H);
    base.addColorStop(0, hex);
    base.addColorStop(1, shade(hex, -18));
    x.fillStyle = base; x.fillRect(0, 0, TEX_W, TEX_H);

    const draw = PATTERNS[patternKey] || PATTERNS['cow-vegtan'];
    draw(x, rnd);
    finish(x, rnd);
    return c;
  }

  function shade(hexStr, amt) {
    const h = hexStr.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
    const r = clamp((n >> 16) + amt, 0, 255), g = clamp((n >> 8 & 255) + amt, 0, 255), b = clamp((n & 255) + amt, 0, 255);
    return `rgb(${r},${g},${b})`;
  }

  /* --------------------------------------------- height field + lighting -- */
  function buildLit(tex, gloss) {
    const sc = document.createElement('canvas');
    sc.width = RW; sc.height = RH;
    const sx = sc.getContext('2d', { willReadFrequently: true });
    sx.imageSmoothingQuality = 'high';
    sx.drawImage(tex, 0, 0, RW, RH);
    const d = sx.getImageData(0, 0, RW, RH).data;
    const H = new Float32Array(RW * RH);
    const base = new Uint8ClampedArray(RW * RH * 4);
    base.set(d);
    for (let i = 0, p = 0; i < H.length; i++, p += 4) {
      H[i] = (d[p] * .299 + d[p + 1] * .587 + d[p + 2] * .114) / 255;
    }
    // H is the height field. The lighting is applied as a low-frequency layer
    // over the FULL-resolution texture, so grain survives the light pass.
    let ar = 0, ag = 0, ab = 0;
    for (let p = 0; p < base.length; p += 4) { ar += base[p]; ag += base[p + 1]; ab += base[p + 2]; }
    const n = base.length / 4;
    const avg = `rgb(${Math.round(ar / n)},${Math.round(ag / n)},${Math.round(ab / n)})`;
    return {
      H, base, avg,
      css: new Array(RW * RH),
      shadeImg: new ImageData(RW, RH),
      specImg: new ImageData(RW, RH),
      shadeCv: null, specCv: null
    };
  }

  function lightPass(entry, yaw, pitch, gloss) {
    const { H, base, css } = entry;
    const shadeD = entry.shadeImg.data, specD = entry.specImg.data;
    // keep the light fixed in world space: rotate it into object space
    const cy = Math.cos(-yaw), sy = Math.sin(-yaw), cp = Math.cos(-pitch), sp = Math.sin(-pitch);
    // world light: up-left, slightly toward the viewer
    let LX = -0.52, LY = -0.74, LZ = 0.42;
    // yaw (around Y)
    let x1 = LX * cy + LZ * sy, z1 = -LX * sy + LZ * cy;
    // pitch (around X)
    let y2 = LY * cp - z1 * sp, z2 = LY * sp + z1 * cp;
    const L = [x1, y2, z2];
    const Hv = (() => {
      const hx = L[0], hy = L[1], hz = L[2] + 1;
      const l = Math.hypot(hx, hy, hz) || 1;
      return [hx / l, hy / l, hz / l];
    })();

    const strength = 2.6, amb = .70, dif = .52;
    const specK = 44 + gloss * 130, shin = 12 + gloss * 40;

    for (let y = 0; y < RH; y++) {
      const yUp = y ? y - 1 : RH - 1, yDn = y === RH - 1 ? 0 : y + 1;
      for (let x = 0; x < RW; x++) {
        const i = y * RW + x;
        const l = H[y * RW + (x ? x - 1 : RW - 1)];
        const r = H[y * RW + (x === RW - 1 ? 0 : x + 1)];
        const u = H[yUp * RW + x], dn = H[yDn * RW + x];
        let nx = (l - r) * strength, ny = (u - dn) * strength, nz = 1;
        const inv = 1 / Math.sqrt(nx * nx + ny * ny + 1);
        nx *= inv; ny *= inv; nz *= inv;
        let ndl = nx * L[0] + ny * L[1] + nz * L[2];
        if (ndl < 0) ndl = 0;
        let ndh = nx * Hv[0] + ny * Hv[1] + nz * Hv[2];
        if (ndh < 0) ndh = 0;
        const spec = Math.pow(ndh, shin) * specK;

        // multiply layer: light scalar (kept at ~1.0 on flat, lit faces)
        const k = amb + dif * ndl;
        const m = clamp(k, 0, 1.35) * 255 / 1.06;
        const p = i * 4;
        shadeD[p] = shadeD[p + 1] = shadeD[p + 2] = clamp(m, 0, 255);
        shadeD[p + 3] = 255;
        // screen layer: specular only
        const sv = clamp(spec, 0, 255);
        specD[p] = sv; specD[p + 1] = sv * .97; specD[p + 2] = sv * .9;
        specD[p + 3] = 255;

        // flat tone for the seam-proof base fill
        css[i] = `rgb(${clamp(base[p] * k + spec, 0, 255) | 0},${clamp(base[p + 1] * k + spec, 0, 255) | 0},${clamp(base[p + 2] * k + spec, 0, 255) | 0})`;
      }
    }
    // rebuild the full-resolution shaded texture: detail stays, light is layered
    if (!entry.shadeCv) {
      entry.shadeCv = document.createElement('canvas'); entry.shadeCv.width = RW; entry.shadeCv.height = RH;
      entry.shadeCtx = entry.shadeCv.getContext('2d');
      entry.specCv = document.createElement('canvas'); entry.specCv.width = RW; entry.specCv.height = RH;
      entry.specCtx = entry.specCv.getContext('2d');
      entry.litHigh = document.createElement('canvas'); entry.litHigh.width = TEX_W; entry.litHigh.height = TEX_H;
      entry.litHighCtx = entry.litHigh.getContext('2d');
    }
    entry.shadeCtx.putImageData(entry.shadeImg, 0, 0);
    entry.specCtx.putImageData(entry.specImg, 0, 0);
    const hx = entry.litHighCtx;
    hx.globalCompositeOperation = 'source-over';
    hx.imageSmoothingQuality = 'high';
    hx.clearRect(0, 0, TEX_W, TEX_H);
    hx.drawImage(entry.tex, 0, 0);
    hx.globalCompositeOperation = 'multiply';
    hx.drawImage(entry.shadeCv, 0, 0, RW, RH, 0, 0, TEX_W, TEX_H);
    hx.globalCompositeOperation = 'screen';
    hx.drawImage(entry.specCv, 0, 0, RW, RH, 0, 0, TEX_W, TEX_H);
    hx.globalCompositeOperation = 'source-over';
    return entry.litHigh;
  }

  /* --------------------------------------------------------- cache entry -- */
  function entryFor(meta) {
    let e = texCache.get(meta.slug);
    if (e) return e;
    let tex;
    if (meta.mosaic) {
      tex = mosaicTexture();
    } else {
      tex = buildTexture(meta.slug, meta.tint || '#8A4B24', meta.tex || 'cow-vegtan');
    }
    const lit = buildLit(tex, GLOSS[meta.tex] ?? .3);
    e = { tex, ...lit, gloss: GLOSS[meta.tex] ?? .3, meta };
    texCache.set(meta.slug, e);
    return e;
  }

  const GLOSS = { 'cow-vegtan': .28, 'cow-aniline': .55, goat: .3, sheep: .22,
                  ostrich: .34, buffalo: .18, croc: .6, deer: .2 };

  function mosaicTexture() {
    const c = document.createElement('canvas');
    c.width = TEX_W; c.height = TEX_H;
    const x = c.getContext('2d');
    x.fillStyle = '#100C09'; x.fillRect(0, 0, TEX_W, TEX_H);
    const slugs = (window.ANILINE?.hides || []).slice(0, 8);
    const cols = 4, rows = 2, tw = TEX_W / cols, th = TEX_H / rows;
    slugs.forEach((h, i) => {
      let e = texCache.get(h.slug);
      if (!e) { e = entryFor(h); }
      const px = (i % cols) * tw, py = Math.floor(i / cols) * th;
      x.drawImage(e.tex, px, py, tw - 2, th - 2);
      x.strokeStyle = 'rgba(16,12,9,.9)'; x.lineWidth = 2;
      x.strokeRect(px, py, tw - 2, th - 2);
    });
    return c;
  }

  /* ========================================================== rendering == */
  function resize() {
    const r = frame.getBoundingClientRect();
    const w = Math.max(240, Math.round(r.width));
    const h = Math.max(200, Math.round(r.height));
    dpr = Math.min(window.devicePixelRatio || 1, 1.85);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    K = 1.52 * canvas.width;
    cx = canvas.width / 2; cy = canvas.height / 2;
    const small = canvas.width < 560 * dpr;
    GW = small ? 44 : 62; GH = small ? 33 : 46;
    RW = small ? 48 : 64; RH = small ? 36 : 48;
    if (current) {
      Object.assign(current, buildLit(current.tex, current.gloss));
      current.litCanvas = null; current.litCtx = null; current.litImage = null;
    }
  }

  const sx = (wx, wy) => wx * Math.cos(ROLL) - wy * Math.sin(ROLL);
  const sy = (wx, wy) => wx * Math.sin(ROLL) + wy * Math.cos(ROLL);

  function render() {
    if (!current) return;
    const e = current;
    const litHigh = lightPass(e, yaw, pitch, e.gloss);

    const W = canvas.width, Hh = canvas.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, Hh);

    const cyaw = Math.cos(yaw), syaw = Math.sin(yaw);
    const cpit = Math.cos(pitch), spit = Math.sin(pitch);
    const cR = Math.cos(ROLL), sR = Math.sin(ROLL);
    const cols = GW + 1, rows = GH + 1;

    // project the grid once
    const px = new Float32Array(cols * rows), py = new Float32Array(cols * rows), pz = new Float32Array(cols * rows);
    for (let j = 0; j < rows; j++) {
      const y = (j / GH - .5) * 2 * BY;
      for (let i = 0; i < cols; i++) {
        const x = (i / GW - .5) * 2 * BX;
        let X = x * cyaw, Z = -x * syaw;              // yaw around Y
        let Y = y * cpit - Z * spit; Z = y * spit + Z * cpit;   // pitch around X
        const zc = Z + CAM;
        const s = K / zc;
        const rx = X * s, ry = Y * s;
        const k = j * cols + i;
        px[k] = cx + (rx * cR - ry * sR);
        py[k] = cy + (rx * sR + ry * cR);
        pz[k] = zc;
      }
    }

    // source rects are taken from the FULL-resolution shaded texture
    const stepU = TEX_W / GW, stepV = TEX_H / GH;
    const expand = .18;         // sub-pixel bleed: covers seams, invisible at this scale
    const litCv = litHigh;

    // silhouette backing: the quads are painted exactly once on top of this,
    // so antialiased hairlines show the hide's own tone instead of the background
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.beginPath();
    const ring = [];
    for (let i = 0; i < GW; i++) ring.push(i);
    for (let j = 0; j < GH; j++) ring.push(j * cols + GW);
    for (let i = GW; i > 0; i--) ring.push(GH * cols + i);
    for (let j = GH; j > 0; j--) ring.push(j * cols);
    ring.forEach((k, idx) => idx ? ctx.lineTo(px[k], py[k]) : ctx.moveTo(px[k], py[k]));
    ctx.closePath();
    ctx.fillStyle = e.avg;
    ctx.fill();

    // ambient contact shadow: a single squashed radial gradient (cheap)
    ctx.setTransform(1, 0, 0, .40, 0, 0);
    const gsh = ctx.createRadialGradient(cx, cy * .52, canvas.width * .04, cx, cy * .52, canvas.width * .60);
    gsh.addColorStop(0, 'rgba(5,3,2,.60)');
    gsh.addColorStop(.55, 'rgba(5,3,2,.26)');
    gsh.addColorStop(1, 'rgba(5,3,2,0)');
    ctx.fillStyle = gsh;
    ctx.fillRect(0, 0, canvas.width, canvas.height / .40);
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    for (let j = 0; j < GH; j++) {
      const r0 = j * cols, r1 = (j + 1) * cols;
      const v0 = j * stepV, v1 = (j + 1) * stepV;
      for (let i = 0; i < GW; i++) {
        const a = r0 + i, b = r0 + i + 1, c = r1 + i + 1, d = r1 + i;
        // texture-space bounding box of this quad
        const u0 = i * stepU - expand, u1 = (i + 1) * stepU + expand;
        const vv0 = v0 - expand, vv1 = v1 + expand;
        // affine map: source rect -> projected parallelogram
        const P00x = px[a], P00y = py[a];
        const P10x = px[b] - P00x, P10y = py[b] - P00y;   // +u direction
        const P01x = px[d] - P00x, P01y = py[d] - P00y;   // +v direction
        const su = u1 - u0, sv = vv1 - vv0;
        const m11 = P10x / su, m12 = P10y / su;
        const m21 = P01x / sv, m22 = P01y / sv;
        const e1 = P00x - (m11 * u0 + m21 * vv0);
        const e2 = P00y - (m12 * u0 + m22 * vv0);

        ctx.setTransform(m11, m12, m21, m22, e1, e2);
        // one exact affine map per quad — no duplicated overdraw, no moiré
        ctx.drawImage(litCv, u0, vv0, su, sv, u0, vv0, su, sv);
      }
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  /* -------------------------------------------------------------- loop --- */
  let rafId = 0, lastFrame = 0, dirty = true;
  const FRAME_MS = 1000 / 30;   // 30fps is plenty for a slow material rotation
  function tick(t) {
    rafId = requestAnimationFrame(tick);
    if (!visible || document.hidden) return;
    if (t - lastFrame < FRAME_MS - 2) return;   // frame budget: yield to the browser
    lastFrame = t;

    if (!dragging) {
      const idle = t - lastInteract > 2600;
      if (autoSpin && idle) { targetYaw += .0042; dirty = true; }
      if (Math.abs(vYaw) > .0004 || Math.abs(vPitch) > .0004) {
        vYaw *= .93; vPitch *= .93;
        targetYaw += vYaw; targetPitch += vPitch;
        dirty = true;
      }
      targetPitch = clamp(targetPitch, -.62, .62);
    }
    const dy = targetYaw - yaw, dp = targetPitch - pitch;
    if (Math.abs(dy) > .0004 || Math.abs(dp) > .0004) dirty = true;
    if (!dirty) return;                        // nothing moved: keep the last frame
    yaw += dy * .12; pitch += dp * .12;
    render();
    dirty = dragging || Math.abs(targetYaw - yaw) > .0004 || Math.abs(targetPitch - pitch) > .0004;
  }

  function start() { if (!running) { running = true; rafId = requestAnimationFrame(tick); } }

  /* ------------------------------------------------------- interaction --- */
  let interacted = false;
  frame.addEventListener('pointerdown', ev => {
    if (ev.target.closest('.stage__tool')) return;
    dragging = true;
    interacted = true;
    lastX = ev.clientX; lastY = ev.clientY;
    frame.classList.add('is-dragging');
    frame.setPointerCapture?.(ev.pointerId);
    hintEl?.classList.add('is-off');
  });
  frame.addEventListener('pointermove', ev => {
    if (!dragging) return;
    const dx = (ev.clientX - lastX) / 240;
    const dy = (ev.clientY - lastY) / 240;
    lastX = ev.clientX; lastY = ev.clientY;
    targetYaw += dx; vYaw = dx * .55;
    targetPitch = clamp(targetPitch + dy, -.62, .62); vPitch = dy * .4;
    lastInteract = performance.now(); dirty = true;
  });
  const endDrag = () => { dragging = false; frame.classList.remove('is-dragging'); lastInteract = performance.now(); };
  frame.addEventListener('pointerup', endDrag);
  frame.addEventListener('pointercancel', endDrag);
  window.addEventListener('blur', endDrag);

  canvas.addEventListener('keydown', ev => {
    const k = ev.key;
    const map = { ArrowLeft: [.1, 0], ArrowRight: [-.1, 0], ArrowUp: [0, -.08], ArrowDown: [0, .08] };
    if (map[k]) {
      ev.preventDefault();
      targetYaw += map[k][0]; targetPitch = clamp(targetPitch + map[k][1], -.62, .62);
      lastInteract = performance.now(); interacted = true; dirty = true;
      hintEl?.classList.add('is-off');
    } else if (k === 'Home' || k === '0') {
      ev.preventDefault(); resetView();
    } else if (k === ' ' || k === 'Enter') {
      ev.preventDefault(); toggleSpin(!autoSpin);
    }
  });

  spinBtn?.addEventListener('click', () => toggleSpin(!autoSpin));
  document.getElementById('stage-reset')?.addEventListener('click', resetView);

  function toggleSpin(v) {
    autoSpin = v;
    spinBtn?.setAttribute('aria-pressed', String(v));
    if (!v) { vYaw = 0; }
    UI.toast(v ? 'چرخش خودکار روشن شد.' : 'چرخش خودکار خاموش شد.');
  }
  function resetView() {
    targetYaw = -.42; targetPitch = .16; vYaw = vPitch = 0;
    lastInteract = performance.now(); dirty = true;
    UI.toast('زاویه‌ی دید بازنشانی شد.');
  }

  /* ------------------------------------------------------------- public -- */
  function set(meta, opts = {}) {
    if (!meta) return;
    const needs = meta.mosaic ? 8 : 1;
    if (!texCache.has(meta.slug) || !current) loadEl?.classList.remove('is-off');
    const done = () => {
      current = entryFor(meta);
      if (meta.mosaic) {
        // generate any missing tiles so the mosaic is complete
        let i = 0;
        const hides = (window.ANILINE?.hides || []).slice(0, 8);
        const step = () => {
          if (i < hides.length) {
            if (!texCache.has(hides[i].slug)) entryFor(hides[i]);
            i++; requestAnimationFrame(step);
          } else {
            current = entryFor(meta);
            loadEl?.classList.add('is-off');
            start();
          }
        };
        step();
        if (nameEl) nameEl.textContent = meta.name;
        if (specEl) specEl.textContent = meta.spec || '';
        return;
      }
      loadEl?.classList.add('is-off');
      start();
    };
    if (nameEl) nameEl.textContent = meta.name;
    if (specEl) specEl.textContent = meta.spec || '';
    if (!interacted && !opts.keepView) { targetYaw = -.42; targetPitch = .16; }
    // let the browser paint the loader before the (heavier) texture build
    requestAnimationFrame(() => requestAnimationFrame(done));
  }

  /* ------------------------------------------------------------- boot --- */
  function boot() {
    if (!window.ANILINE) return;
    resize();
    const first = window.ANILINE.hides[0];
    set({ slug: first.slug, name: first.name, spec: `${UI.toFa(first.thicknessMm)} میلی‌متر · ${first.origin}`, tint: first.tint, tex: first.tex });
    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { resize(); }, 180); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(en => { visible = en[0].isIntersecting; }, { threshold: .01 }).observe(frame);
    }
  }

  return { boot, set, toggleSpin, resetView, canvas, get yaw() { return yaw; }, get pitch() { return pitch; } };
})();
