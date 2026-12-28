/* eslint no-unused-vars: "off" -- render.py liest die Funktionen aus */
// Verformt die Vektorpunkte einer Figur pro Bild; keine Schnittkanten, keine Zusatzbibliothek.
function parseSVG(t) {
  const vb = t
      .match(/viewBox="([^"]+)"/)[1]
      .split(/[ ,]+/)
      .map(Number),
    P = [];
  for (const m of t.matchAll(/<(path|g)\b[^>]*>/g)) {
    const s = m[0];
    if (m[1] !== 'path') continue;
    const d = (s.match(/\sd="([^"]*)"/) || [])[1];
    if (!d) continue;
    const tr = (s.match(/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/) || [0, 0, 0]).map(Number),
      f = (s.match(/\sfill="([^"]+)"/) || [])[1] || '#11120f',
      st = (s.match(/\sstroke="([^"]+)"/) || [])[1],
      sw = +((s.match(/stroke-width="([^"]+)"/) || [])[1] || 0);
    const ops = [],
      pt = [];
    let c = null,
      x = 0,
      y = 0,
      sx = 0,
      sy = 0;
    const tk = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
    let i = 0;
    const n = () => +tk[i++],
      put = (a, b) => pt.push(a + tr[1], b + tr[2]);
    while (i < tk.length) {
      if (/[a-zA-Z]/.test(tk[i])) c = tk[i++];
      const r = c >= 'a',
        X = r ? x : 0,
        Y = r ? y : 0;
      switch (c.toUpperCase()) {
        case 'M':
          x = X + n();
          y = Y + n();
          sx = x;
          sy = y;
          ops.push(0);
          put(x, y);
          c = r ? 'l' : 'L';
          break;
        case 'L':
          x = X + n();
          y = Y + n();
          ops.push(1);
          put(x, y);
          break;
        case 'H':
          x = X + n();
          ops.push(1);
          put(x, y);
          break;
        case 'V':
          y = Y + n();
          ops.push(1);
          put(x, y);
          break;
        case 'C': {
          const a = [n(), n(), n(), n(), n(), n()];
          put(X + a[0], Y + a[1]);
          put(X + a[2], Y + a[3]);
          x = X + a[4];
          y = Y + a[5];
          ops.push(2);
          put(x, y);
          break;
        }
        case 'Q': {
          const a = X + n(),
            b = Y + n(),
            x2 = X + n(),
            y2 = Y + n();
          put(x + ((a - x) * 2) / 3, y + ((b - y) * 2) / 3);
          put(x2 + ((a - x2) * 2) / 3, y2 + ((b - y2) * 2) / 3);
          x = x2;
          y = y2;
          ops.push(2);
          put(x, y);
          break;
        }
        case 'A': {
          const a = [n(), n(), n(), n(), n()],
            x2 = X + n(),
            y2 = Y + n();
          for (const c of arc(x, y, ...a, x2, y2)) {
            for (let j = 0; j < 6; j += 2) put(c[j], c[j + 1]);
            ops.push(2);
          }
          x = x2;
          y = y2;
          break;
        }
        case 'Z':
          ops.push(3);
          x = sx;
          y = sy;
          break;
        default:
          throw Error('Befehl ' + c);
      }
    }
    P.push({ f, st, sw, eo: /fill-rule="evenodd"/.test(s), ops, pt: Float32Array.from(pt) });
  }
  return { vb, P };
}
function segD(px, py, Q) {
  let ins = false,
    b = 1e9;
  for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) {
    const [ax, ay] = Q[j],
      [bx, by] = Q[i];
    if (ay > py !== by > py && px < ((bx - ax) * (py - ay)) / (by - ay) + ax) ins = !ins;
    const dx = bx - ax,
      dy = by - ay,
      u = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
    b = Math.min(b, Math.hypot(px - ax - u * dx, py - ay - u * dy));
  }
  return ins ? -b : b;
}
const ss = (a, b, x) => {
  x = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
function prepare(M, A) {
  const H = M.vb[3];
  M.A = A;
  M.H = H;
  const [rx, ry] = A.hair.root,
    [tx, ty] = A.hair.tip,
    hl = Math.hypot(tx - rx, ty - ry) || 1,
    ux = (tx - rx) / hl,
    uy = (ty - ry) / hl;
  M.nx = -uy;
  M.ny = ux;
  for (const e of A.eyes || []) {
    const p = e.poly,
      o = [0],
      pt = [p[0][0], p[0][1]];
    for (const q of p.slice(1)) {
      o.push(1);
      pt.push(...q);
    }
    o.push(3);
    const [a, b, c] = e.lid;
    M.P.push(
      { f: e.skin, ops: o, pt: Float32Array.from(pt), lid: 1 },
      {
        f: 'none',
        st: '#11120f',
        sw: Math.max(5, H * 0.0032),
        ops: [0, 2],
        lid: 1,
        pt: Float32Array.from([
          ...a,
          a[0] + ((b[0] - a[0]) * 2) / 3,
          a[1] + ((b[1] - a[1]) * 2) / 3,
          c[0] + ((b[0] - c[0]) * 2) / 3,
          c[1] + ((b[1] - c[1]) * 2) / 3,
          ...c,
        ]),
      },
    );
  }
  for (const p of M.P) {
    const n = p.pt.length / 2,
      w = (p.w = new Float32Array(n * 4));
    let any = 0;
    for (let i = 0; i < n; i++) {
      const x = p.pt[2 * i],
        y = p.pt[2 * i + 1];
      const body = A.nur_kopf ? 0 : 1 - ss(A.shoulder_y, A.hip_y, y),
        leg = A.nur_kopf ? 0 : Math.max(0, Math.min(1, (A.ground_y - y) / (A.ground_y - A.hip_y)));
      const hair = Math.max(0, 1 - ss(0, H * 0.012, segD(x, y, A.hair.poly))),
        head = Math.max(hair, 1 - ss(0, H * 0.03, segD(x, y, A.head_poly)));
      const u = Math.max(0, Math.min(1.15, ((x - rx) * ux + (y - ry) * uy) / hl));
      w[4 * i] = body;
      w[4 * i + 1] = leg;
      w[4 * i + 2] = head;
      w[4 * i + 3] = hair * u * u;
      any = Math.max(any, body, leg, head);
    }
    p.stat = !any;
    p.u = null;
  }
  return M;
}
const DAUER = { ruhe: 4, nicken: 2 };
function draw(g, M, mode, t, scale, ox, oy) {
  const A = M.A,
    H = M.H,
    T = (2 * Math.PI * t) / DAUER[mode];
  let br = 0,
    bob = 0,
    rot,
    dy = 0,
    ha,
    ph,
    lid;
  if (mode === 'ruhe') {
    br = H * 0.0042 * (0.5 - 0.5 * Math.cos(T));
    rot = 0.011 * Math.sin(T);
    ha = H * 0.0115;
    lid = (t > 2.55 && t < 2.71) || (t > 2.9 && t < 3.02);
    ph = T;
  } else {
    const b = 0.5 - 0.5 * Math.cos(4 * T),
      k = b * b * (3 - 2 * b);
    bob = H * 0.0065 * k;
    rot = 0.055 * k * (A.blick === 'links' ? -1 : 1);
    dy = H * 0.006 * k;
    ha = H * 0.013;
    ph = 2 * T;
    lid = false;
  }
  const c = Math.cos(rot),
    s = Math.sin(rot),
    [nx, ny] = A.neck;
  g.save();
  g.setTransform(scale, 0, 0, scale, ox, oy);
  g.lineCap = 'round';
  for (const p of M.P) {
    if (p.lid && !lid) continue;
    const n = p.pt.length / 2,
      q = p.q || (p.q = new Float32Array(n * 2));
    for (let i = 0; i < n; i++) {
      let x = p.pt[2 * i],
        y = p.pt[2 * i + 1];
      if (!p.stat) {
        const b = p.w[4 * i],
          l = p.w[4 * i + 1],
          h = p.w[4 * i + 2],
          hr = p.w[4 * i + 3];
        if (hr) {
          const o =
            ha *
            hr *
            (Math.sin(ph - 2.6 * Math.sqrt(hr)) + 0.35 * Math.sin(2 * ph - 4 * Math.sqrt(hr) + 1));
          x += M.nx * o;
          y += M.ny * o;
        }
        if (h) {
          const dx = x - nx,
            dz = y - ny;
          x += h * (dx * c - dz * s - dx);
          y += h * (dx * s + dz * c - dz + dy);
        }
        y += bob * l - br * b;
      }
      q[2 * i] = x;
      q[2 * i + 1] = y;
    }
    g.beginPath();
    let k = 0;
    for (const o of p.ops) {
      if (o === 0) {
        g.moveTo(q[k], q[k + 1]);
        k += 2;
      } else if (o === 1) {
        g.lineTo(q[k], q[k + 1]);
        k += 2;
      } else if (o === 2) {
        g.bezierCurveTo(q[k], q[k + 1], q[k + 2], q[k + 3], q[k + 4], q[k + 5]);
        k += 6;
      } else g.closePath();
    }
    if (p.f !== 'none') {
      g.fillStyle = p.f;
      g.fill(p.eo ? 'evenodd' : 'nonzero');
    }
    if (p.st) {
      g.strokeStyle = p.st;
      g.lineWidth = p.sw;
      g.stroke();
    }
  }
  g.restore();
}

function arc(x1, y1, rx, ry, ph, fa, fs, x2, y2) {
  if (!rx || !ry) return [[x1, y1, x2, y2, x2, y2]];
  ph *= Math.PI / 180;
  const C = Math.cos(ph),
    S = Math.sin(ph),
    dx = (x1 - x2) / 2,
    dy = (y1 - y2) / 2,
    a = C * dx + S * dy,
    b = -S * dx + C * dy;
  rx = Math.abs(rx);
  ry = Math.abs(ry);
  const l = (a * a) / rx / rx + (b * b) / ry / ry;
  if (l > 1) {
    rx *= Math.sqrt(l);
    ry *= Math.sqrt(l);
  }
  const den = rx * rx * b * b + ry * ry * a * a,
    k = (fa == fs ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - den) / den)),
    cx1 = (k * rx * b) / ry,
    cy1 = (-k * ry * a) / rx,
    cx = C * cx1 - S * cy1 + (x1 + x2) / 2,
    cy = S * cx1 + C * cy1 + (y1 + y2) / 2;
  const t1 = Math.atan2((b - cy1) / ry, (a - cx1) / rx);
  let d = Math.atan2((-b - cy1) / ry, (-a - cx1) / rx) - t1;
  if (fs && d < 0) d += 2 * Math.PI;
  if (!fs && d > 0) d -= 2 * Math.PI;
  const N = Math.ceil(Math.abs(d) / (Math.PI / 2) - 1e-6),
    e = d / N,
    h = (4 / 3) * Math.tan(e / 4),
    R = [];
  const P = (u, v) => [cx + C * rx * u - S * ry * v, cy + S * rx * u + C * ry * v];
  for (let i = 0; i < N; i++) {
    const p = t1 + i * e,
      q = p + e;
    R.push([
      ...P(Math.cos(p) - h * Math.sin(p), Math.sin(p) + h * Math.cos(p)),
      ...P(Math.cos(q) + h * Math.sin(q), Math.sin(q) - h * Math.cos(q)),
      ...P(Math.cos(q), Math.sin(q)),
    ]);
  }
  return R;
}
