import * as THREE from "three";

// Moteur 3D du Case Opening (coffre, pioche, fissures, débris, fond vidéo WebGL, effets 2D).
// Porté de Matrix_Hub___Case_Opening.html ; les textures/vidéo sont chargées depuis /media/cases.

const T = THREE;
const VIOLET_HEX = "#8b2cf5";
export const BG_FRAME_COUNT = 63;
const frameUrl = (i) => `/media/cases/bg/frame-${String(i).padStart(2, "0")}.webp`;

export function isWebGLAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl") || c.getContext("experimental-webgl")));
  } catch {
    return false;
  }
}

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

export async function createCaseScene({ chestCanvas, pickCanvas, bgCanvas, fxCanvas, getChestEl, baseColor, onContextLost }) {
  if (!isWebGLAvailable()) throw new Error("WebGL indisponible");

  const state = { phase: "idle", hits: 0, open: false, rays: 0, rayColor: "#fff", tinted: null, sel: baseColor, picked: false };
  let disposed = false;
  const disposables = [];
  const track = (o) => { disposables.push(o); return o; };
  const reduced = () => window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  // ---- Coffre 3D ----
  const re = track(new T.WebGLRenderer({ canvas: chestCanvas, antialias: true, alpha: true, preserveDrawingBuffer: true }));
  re.setPixelRatio(dpr);
  re.setSize(724, 600, false);
  const sc = new T.Scene();
  const cam = new T.PerspectiveCamera(24.7, 724 / 600, 0.1, 50);
  cam.position.set(0, 3.7, 13.6);
  cam.lookAt(0, 0.32, 0);
  const es = new T.Scene();
  [["#ffffff", 0, 8, 3], ["#8888ff", -8, 2, 4], ["#ffffff", 7, 3, 5], ["#5533aa", 0, 0, -8]].forEach(([c, x, y, z]) => {
    const m = new T.Mesh(new T.PlaneGeometry(6, 3), new T.MeshBasicMaterial({ color: c, side: T.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    es.add(m);
  });
  const pmrem = track(new T.PMREMGenerator(re));
  const envRT = pmrem.fromScene(es, 0.05);
  sc.environment = envRT.texture;
  sc.add(new T.AmbientLight("#ffffff", 0.65));
  const sun = new T.DirectionalLight("#ffffff", 1.35);
  sun.position.set(-3, 6, 6);
  sc.add(sun);
  const fill = new T.DirectionalLight("#ffffff", 0.55);
  fill.position.set(5, 2, 7);
  sc.add(fill);

  const std = (me, ro) => new T.MeshStandardMaterial({ metalness: me, roughness: ro });
  const armor = std(0.42, 0.36), plate = std(0.5, 0.4), edge = std(0.35, 0.38);
  const neon = new T.MeshBasicMaterial(), emblem = new T.MeshBasicMaterial({ transparent: true });
  const box = (w, h, d, m, x, y, z, p, b = 0.07) => {
    b = Math.min(b, Math.min(w, h, d) * 0.3);
    const a = w / 2 - b, c = h / 2 - b, k = Math.min(a, c) * 0.25;
    const q = new T.Shape([[-a + k, -c], [a - k, -c], [a, -c + k], [a, c - k], [a - k, c], [-a + k, c], [-a, c - k], [-a, -c + k]].map((v) => new T.Vector2(...v)));
    const g = new T.ExtrudeGeometry(q, { depth: d - 2 * b, bevelSize: b, bevelThickness: b, bevelSegments: 3 });
    g.translate(0, 0, -d / 2 + b);
    const o = new T.Mesh(g, m);
    o.position.set(x, y, z);
    p.add(o);
    return o;
  };
  const model = new T.Group();
  sc.add(model);
  const lid = new T.Group();
  lid.name = "lid";
  lid.position.set(0, 0.3, -1.05);
  model.add(lid);
  box(4.2, 1.5, 2.1, armor, 0, -0.45, 0, model, 0.14);
  box(4.3, 0.62, 2.18, armor, 0, 0.34, 1.05, lid, 0.22);
  box(3.5, 0.22, 1.7, plate, 0, 0.72, 1.05, lid);
  box(3.9, 0.04, 1.8, neon, 0, 0.31, 0, model);
  for (const x of [-1.25, 1.25]) {
    box(0.42, 1.62, 2.28, edge, x, -0.45, 0, model);
    box(0.42, 0.72, 2.32, edge, x, 0.38, 1.05, lid);
    box(0.42, 0.06, 1.8, edge, x, 0.84, 1.05, lid);
    for (const y of [-1.02, -0.84, -0.66, -0.18]) box(0.24, 0.045, 0.04, neon, x, y, 1.155, model);
    for (const y of [0.3, 0.48, 0.66]) box(0.24, 0.045, 0.04, neon, x, y, 2.22, lid);
    for (const z of [0.4, 0.72, 1.04, 1.36, 1.68]) box(0.24, 0.03, 0.06, neon, x, 0.882, z, lid);
    box(0.28, 0.42, 0.14, edge, x, 0.22, 1.18, model);
    box(0.2, 0.08, 0.06, neon, x, 0.2, 1.27, model);
  }
  for (const x of [-2.08, 2.08]) {
    for (const z of [-1, 1]) {
      box(0.34, 1.66, 0.34, edge, x, -0.45, z, model);
      box(0.36, 0.68, 0.36, edge, x, 0.34, z + 1.05, lid);
    }
    box(0.07, 1, 0.05, neon, x * 0.86, -0.45, 1.09, model);
  }
  box(1.55, 1.22, 0.14, edge, 0, -0.43, 1.08, model);
  box(1.35, 1.04, 0.14, plate, 0, -0.43, 1.13, model);
  for (const y of [-1.14, 0.17]) box(1.5, 0.045, 0.04, neon, 0, y, 1.13, model);
  const logo = new T.Mesh(new T.PlaneGeometry(0.95, 0.98), emblem);
  logo.position.set(0, -0.43, 1.22);
  model.add(logo);
  const mats = [armor, plate, edge, neon, emblem];
  const ghost = mats.map((m) => { const c = m.clone(); c.transparent = true; c.opacity = 0.16; c.depthWrite = false; return c; });
  let mirror = null, mlid = null;
  const paint3 = (c) => {
    armor.color.set(c).multiplyScalar(0.95);
    plate.color.set(c).multiplyScalar(0.4);
    edge.color.set("#07050b");
    neon.color.set(c).lerp(new T.Color("#fff"), 0.3);
    emblem.color.copy(neon.color);
    ghost.forEach((g, i) => g.color.copy(mats[i].color));
  };
  const now3 = new T.Color(baseColor), want3 = new T.Color();
  let angle = 0;

  // ---- Pioche 3D ----
  const pr = track(new T.WebGLRenderer({ canvas: pickCanvas, antialias: true, alpha: true }));
  pr.setPixelRatio(dpr);
  pr.setSize(320, 300, false);
  const ps = new T.Scene();
  const pc = new T.PerspectiveCamera(30, 320 / 300, 10, 2000);
  pc.position.z = 559.8;
  const pmrem2 = track(new T.PMREMGenerator(pr));
  const envRT2 = pmrem2.fromScene(es, 0.05);
  ps.environment = envRT2.texture;
  ps.add(new T.AmbientLight("#b9a0ff", 0.5));
  const key = new T.DirectionalLight("#ffffff", 1.4);
  key.position.set(-2, 3, 4);
  const rim = new T.PointLight("#c04bff", 2, 700);
  rim.position.set(-80, 40, 120);
  ps.add(key, rim);
  const pm = (c, me, ro) => new T.MeshStandardMaterial({ color: c, metalness: me, roughness: ro });
  const steel = pm("#c9c2e8", 1, 0.2), wood = pm("#3b2a63", 0.25, 0.55), grip = pm("#8b35e8", 0.5, 0.35);
  const axe = new T.Group();
  axe.position.set(86, -109, 0);
  ps.add(axe);
  const cyl = (r1, r2, h, m, y) => { const o = new T.Mesh(new T.CylinderGeometry(r1, r2, h, 20), m); o.position.y = y; axe.add(o); };
  cyl(7, 9, 178, wood, 82); cyl(11, 11, 52, grip, 18); cyl(12, 12, 7, steel, -9); cyl(11, 11, 30, steel, 165);
  const hs = new T.Shape();
  hs.moveTo(-92, -34); hs.quadraticCurveTo(-52, 32, 0, 26); hs.quadraticCurveTo(48, 28, 78, -16); hs.quadraticCurveTo(38, 4, 0, -1); hs.quadraticCurveTo(-46, 2, -92, -34);
  const hg = new T.ExtrudeGeometry(hs, { depth: 14, bevelSize: 4, bevelThickness: 5, bevelSegments: 3, curveSegments: 24 });
  hg.translate(0, 0, -7);
  const head = new T.Mesh(hg, steel);
  head.position.y = 156;
  axe.add(head);
  let tSwing = -1e9;

  // ---- Fissures projetées sur la surface du coffre ----
  const cracks = [];
  const dark = new T.MeshBasicMaterial({ color: "#05010d", side: T.DoubleSide });
  const glow = new T.MeshBasicMaterial();
  const unit = new T.BoxGeometry(1, 1, 1);
  const lip = new T.MeshBasicMaterial();
  const ray = new T.Raycaster();
  function buildCracks() {
    model.rotation.y = 0;
    model.updateMatrixWorld(true);
    const rnd = (a, b) => a + Math.random() * (b - a), V = (x, y, z) => new T.Vector3(x, y, z);
    const faces = { f: [(u, v) => V(u, v, 6), V(0, 0, -1)], t: [(u, v) => V(u, 6, v), V(0, -1, 0)], r: [(u, v) => V(6, v, u), V(-1, 0, 0)], l: [(u, v) => V(-6, v, u), V(1, 0, 0)] };
    const impacts = [[["f", 1.35, -0.25], ["t", 1.3, 0.4]], [["f", -1.35, -0.7], ["r", 0.2, -0.3]], [["f", 0.5, 0.45], ["l", 0, -0.2]], [["f", -1.65, 0.45], ["t", -0.8, 0.3]], [["f", -0.6, -0.9], ["f", 1.9, 0.55], ["r", -0.4, 0.3]]];
    impacts.forEach((list, stage) => list.forEach(([k, ou, ov]) => {
      const [org, dir] = faces[k];
      const cast = (u, v) => {
        ray.set(org(u, v), dir);
        const h = ray.intersectObjects(model.children, true).find((h) => !h.object.userData.crack);
        if (!h) return null;
        let o = h.object;
        while (o !== model && o !== lid) o = o.parent;
        return { p: h.point.clone().addScaledVector(dir, -0.012), o };
      };
      const add = (q, o, th) => { q.userData = { crack: 1, th }; q.visible = false; cracks.push([q, o]); };
      const seg = (A, B, w, m, lift, th) => {
        const q = new T.Mesh(unit, m), a = A.p.clone().addScaledVector(dir, -lift), b = B.p.clone().addScaledVector(dir, -lift);
        q.scale.set(w, 0.012 + lift, a.distanceTo(b) + w * 0.5);
        q.position.copy(a).add(b).multiplyScalar(0.5);
        q.lookAt(b);
        add(q, A.o, th);
      };
      const split = (u, v, a, len, w, t0) => {
        let prev = cast(u, v), d = a;
        for (let j = 0; j < len; j++) {
          d = a + (Math.random() < 0.3 ? rnd(-1.3, 1.3) : rnd(-0.35, 0.35));
          const st = rnd(0.05, 0.13);
          u += Math.cos(d) * st; v += Math.sin(d) * st;
          const cur = cast(u, v), th = (stage + Math.min(0.92, t0 + (j / len) * 0.6)) / 5;
          if (prev && cur && prev.o === cur.o && prev.p.distanceTo(cur.p) < 0.32) {
            const ww = w * (1 - (j / len) * 0.88) * rnd(0.55, 1.5);
            seg(prev, cur, ww, dark, 0.004, th);
            if (ww > 0.04) {
              seg(prev, cur, ww * 0.2, glow, 0.012, th);
              const off = V(-Math.sin(d), Math.cos(d), 0);
              if (k === "f") {
                off.multiplyScalar(ww * 0.65);
                const A = { p: prev.p.clone().add(off), o: prev.o }, B = { p: cur.p.clone().add(off), o: cur.o };
                seg(A, B, 0.014, lip, 0.008, th);
              }
            }
          }
          prev = cur;
          if (w > 0.035 && j > 1 && Math.random() < 0.13) split(u, v, a + (Math.random() < 0.5 ? -1 : 1) * rnd(0.5, 1), ((len - j) * 0.55) | 0, w * 0.45, t0 + (j / len) * 0.6);
        }
      };
      const main = rnd(-0.5, 0.5) + (Math.random() < 0.5 ? 0 : 1.57);
      [main, main + 3.14 + rnd(-0.4, 0.4), main + rnd(1.2, 1.9)].forEach((a, i) => split(ou, ov, a, (i < 2 ? rnd(13, 20) : rnd(7, 11)) | 0, (i < 2 ? 0.1 : 0.065) + stage * 0.008, 0));
      const c = cast(ou, ov), rimPts = [...Array(7)].map((_, i) => { const a = i * 0.9 + rnd(-0.3, 0.3), r = rnd(0.06, 0.23); return cast(ou + Math.cos(a) * r, ov + Math.sin(a) * r); });
      if (c) rimPts.forEach((A, i) => {
        const B = rimPts[(i + 1) % 7];
        if (!A || !B || A.o !== c.o || B.o !== c.o || A.p.distanceTo(B.p) > 0.5) return;
        const mid = c.p.clone().add(A.p).add(B.p).divideScalar(3);
        const g = new T.BufferGeometry().setFromPoints([c.p, A.p, B.p].map((x) => x.clone().sub(mid).addScaledVector(dir, -0.014)));
        const q = new T.Mesh(g, dark);
        q.position.copy(mid);
        add(q, c.o, (stage + 0.05) / 5);
        seg(A, B, 0.018, lip, 0.016, (stage + 0.08) / 5);
      });
    }));
    cracks.forEach(([q, o]) => { model.add(q); if (o === lid) o.attach(q); });
  }

  // ---- Débris ----
  const shardG = new T.TetrahedronGeometry(1);
  const shards = [];
  let shown = 0, lastT = 0;
  function shardBurst(from, to) {
    const fresh = cracks.filter(([q]) => q.userData.th > from && q.userData.th <= to);
    if (!fresh.length) return;
    for (let i = 0; i < 26; i++) {
      const q = fresh[(Math.random() * fresh.length) | 0][0], m = new T.Mesh(shardG, [armor, plate, edge][i % 3]);
      q.getWorldPosition(m.position);
      m.scale.setScalar(0.03 + Math.random() * 0.08);
      sc.add(m);
      shards.push({ m, life: 0.8, v: new T.Vector3(m.position.x * 0.7 + (Math.random() - 0.5) * 2, 1 + Math.random() * 3, 1 + Math.random() * 2.5) });
    }
  }
  function showCracks() {
    const now = performance.now(), dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    const lvl = state.phase === "mine" ? state.hits / 5 : state.phase === "tense" || state.phase === "reveal" ? 1 : 0;
    lip.color.copy(armor.color).lerp(new T.Color("#fff"), 0.55);
    glow.color.copy(neon.color).lerp(new T.Color("#fff"), 0.4);
    if (lvl > shown && !reduced()) shardBurst(shown, lvl);
    shown = lvl;
    cracks.forEach(([q]) => {
      if (q.userData.th > lvl) { q.visible = false; q.userData.at = 0; }
      else { q.userData.at ||= now + ((q.userData.th * 5) % 1) * 130; q.visible = now >= q.userData.at; }
    });
    for (let i = shards.length - 1; i >= 0; i--) {
      const d = shards[i];
      d.life -= dt; d.v.y -= 11 * dt;
      d.m.position.addScaledVector(d.v, dt);
      d.m.rotation.x += 9 * dt; d.m.rotation.y += 7 * dt;
      if (d.life <= 0) { sc.remove(d.m); shards.splice(i, 1); }
    }
  }

  // ---- Fond vidéo WebGL (teinte de la fumée selon la caisse) ----
  const vid = document.createElement("video");
  vid.muted = vid.loop = vid.playsInline = true;
  vid.autoplay = true;
  vid.src = "/media/cases/bg-loop.mp4";
  const play = () => vid.play().catch(() => {});
  play();
  const onPointer = () => { if (vid.paused) play(); };
  window.addEventListener("pointerdown", onPointer);
  const br = track(new T.WebGLRenderer({ canvas: bgCanvas }));
  br.setSize(1280, 732, false);
  const VIOLET = new T.Color(VIOLET_HEX), smoke = VIOLET.clone(), aim = new T.Color();
  const vt = track(new T.VideoTexture(vid));
  vt.minFilter = vt.magFilter = T.LinearFilter;
  vt.generateMipmaps = false;
  const bs = new T.Scene(), bc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const bu = { map: { value: vt }, base: { value: VIOLET }, smoke: { value: smoke }, scale: { value: new T.Vector2(1, 1) } };
  bs.add(new T.Mesh(track(new T.PlaneGeometry(2, 2)), track(new T.ShaderMaterial({
    uniforms: bu,
    vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position,1.);}",
    fragmentShader: `uniform sampler2D map;uniform vec3 base,smoke;uniform vec2 scale;varying vec2 v;
vec3 paint(vec3 p,vec3 c){float mx=max(p.r,max(p.g,p.b)),mn=min(p.r,min(p.g,p.b));float cm=max(c.r,max(c.g,c.b)),cn=min(c.r,min(c.g,c.b));
 vec3 hue=mix(vec3(mn),vec3(mx),clamp((c-cn)/max(cm-cn,.001),0.,1.));
 vec3 white=vec3(min(1.,mix(mn,mx,.8)*1.05));return mix(white,hue,smoothstep(.12,.45,(cm-cn)/max(cm,.001)));}
void main(){vec2 u=(v-.5)*scale+.5;vec3 p=texture2D(map,u).rgb;float x=u.x,y=1.-u.y;
 float low=smoothstep(.43,.55,y)*(1.-smoothstep(.70,.735,y));
 float wisp=smoothstep(.27,.33,x)*(1.-smoothstep(.67,.73,x))*(1.-smoothstep(.70,.735,y));
 wisp*=smoothstep(.85,1.15,length((vec2(x,y)-vec2(.5,.315))/vec2(.125,.18)));
 gl_FragColor=vec4(mix(paint(p,base),paint(p,smoke),max(low,wisp)),1.);}`,
  }))));

  // Secours si la vidéo est bloquée : images extraites de la vidéo (15 i/s), chargées à la demande.
  const frames = [];
  let framesRequested = false;
  const requestFrames = () => {
    if (framesRequested) return;
    framesRequested = true;
    for (let i = 0; i < BG_FRAME_COUNT; i++) { const im = new Image(); im.src = frameUrl(i); frames.push(im); }
  };
  const bgc = document.createElement("canvas");
  bgc.width = 960; bgc.height = 549;
  const bgx = bgc.getContext("2d");
  const ft = track(new T.CanvasTexture(bgc));
  ft.minFilter = ft.magFilter = T.LinearFilter;
  ft.generateMipmaps = false;
  let lastFrame = -1, vt0 = 0, moved = 0;

  const fitBg = () => {
    const w = bgCanvas.clientWidth || 1, h = bgCanvas.clientHeight || 1, ca = w / h, va = 1672 / 955;
    bu.scale.value.set(ca > va ? 1 : ca / va, ca > va ? va / ca : 1);
  };

  // ---- Effets 2D (particules, ondes, rayons) ----
  const g = fxCanvas.getContext("2d");
  let P = [], waves = [];
  const fitFx = () => {
    const w = fxCanvas.clientWidth || 1, h = fxCanvas.clientHeight || 1;
    fxCanvas.width = Math.round(w); fxCanvas.height = Math.round(h);
    fitBg();
  };
  const ro = new ResizeObserver(fitFx);
  ro.observe(fxCanvas);
  fitFx();
  const pos = () => {
    const el = getChestEl();
    if (!el) return [0, 0];
    const a = el.getBoundingClientRect(), b = fxCanvas.getBoundingClientRect(), k = fxCanvas.width / (b.width || 1);
    return [(a.left - b.left + a.width / 2) * k, (a.top - b.top + a.height * 0.45) * k];
  };
  function burst(n, col, up = 0, dx = 0) {
    const [x, y] = pos();
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 2 + Math.random() * 11; P.push({ x: x + dx, y: y + up, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, l: 1, col }); }
  }
  const wave = (col, up = 0) => { const [x, y] = pos(); waves.push({ x, y: y + up, t: 0, col }); };
  function drawFx(t) {
    g.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    g.globalCompositeOperation = "lighter";
    if (state.rays) {
      const [x, y] = pos(), col = state.rayColor;
      for (let i = 0; i < 14; i++) {
        const a = -1.57 + (i - 6.5) * 0.17 + Math.sin(t / 600 + i * 2) * 0.1, w = 0.025 + 0.025 * Math.sin(i * 5), l = g.createRadialGradient(x, y, 0, x, y, 620);
        l.addColorStop(0, col); l.addColorStop(1, "#0000");
        g.globalAlpha = state.rays * (0.22 + 0.18 * Math.sin(t / 300 + i * 3));
        g.fillStyle = l; g.beginPath(); g.moveTo(x, y); g.arc(x, y, 620, a - w, a + w); g.fill();
      }
      for (let i = 0; i < 40; i++) {
        const k = (i / 40 + t / 5000) % 1, a = i * 2.4 + t / 600;
        g.globalAlpha = 1 - k; g.fillStyle = col; g.beginPath(); g.arc(x + Math.cos(a) * (240 - k * 90), y + 60 - k * 380 + Math.sin(a) * 35, 3, 0, 7); g.fill();
      }
    }
    P = P.filter((p) => p.l > 0);
    for (const p of P) { p.x += p.vx; p.y += p.vy; p.vy += 0.3; p.l -= 0.022; g.globalAlpha = Math.max(0, p.l); g.fillStyle = p.col; g.beginPath(); g.arc(p.x, p.y, 3.5, 0, 7); g.fill(); }
    waves = waves.filter((w) => w.t < 1);
    for (const w of waves) { w.t += 0.025; g.globalAlpha = 1 - w.t; g.strokeStyle = w.col; g.lineWidth = 8 * (1 - w.t); g.beginPath(); g.ellipse(w.x, w.y, 80 + w.t * 520, (80 + w.t * 520) * 0.3, 0, 0, 7); g.stroke(); }
    g.globalAlpha = 1;
  }

  // ---- Boucle unique ----
  let raf = 0, ready = false;
  const mix = (a, b, k) => a + (b - a) * k;
  function frame(now) {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    // fond
    const t = vid.currentTime;
    if (t !== vt0) { vt0 = t; moved = now; }
    if (t > 0 && now - moved < 500) bu.map.value = vt;
    else {
      requestFrames();
      const n = Math.floor(now * 0.015) % BG_FRAME_COUNT, im = frames[n];
      if (im && n !== lastFrame && im.complete && im.naturalWidth) { lastFrame = n; bgx.drawImage(im, 0, 0, 960, 549); ft.needsUpdate = true; bu.map.value = ft; }
    }
    smoke.lerp(state.phase === "idle" && !state.picked ? VIOLET : aim.set(state.tinted || state.sel), 0.12);
    br.render(bs, bc);
    // coffre
    if (ready) {
      now3.lerp(want3.set(state.tinted || state.sel), 0.18);
      paint3(now3);
      angle += ((state.open ? -1.9 : 0) - angle) * 0.12;
      lid.rotation.x = angle;
      if (mlid) mlid.rotation.x = angle;
      model.rotation.y = Math.sin(now / 2200) * 0.09;
      if (mirror) mirror.rotation.y = model.rotation.y;
      showCracks();
      re.render(sc, cam);
    }
    // pioche
    const e = now - tSwing;
    let z = 0.34, y = -0.35;
    if (e >= 0 && e < 60) { const k = e / 60; z = mix(0.34, -0.05, k); y = mix(-0.35, -0.7, k); }
    else if (e >= 60 && e < 135) { const k = ((e - 60) / 75) ** 2; z = mix(-0.05, 1.65, k); y = mix(-0.7, 0.25, k); }
    else if (e >= 135 && e < 320) { const k = 1 - (1 - (e - 135) / 185) ** 3; z = mix(1.65, 0.34, k); y = mix(0.25, -0.35, k); }
    axe.rotation.set(0, y, z);
    if (pickCanvas.classList.contains("on")) pr.render(ps, pc);
    drawFx(now);
  }

  const lost = (ev) => { ev.preventDefault(); onContextLost?.(); };
  [chestCanvas, pickCanvas, bgCanvas].forEach((c) => c.addEventListener("webglcontextlost", lost));

  // Emblème : le PNG devient une silhouette blanche teintée par le néon.
  const emblemImg = await loadImage("/media/cases/reward-crown.webp");
  if (disposed) return null;
  if (emblemImg) {
    const c = document.createElement("canvas");
    c.width = emblemImg.width; c.height = emblemImg.height;
    const x = c.getContext("2d");
    x.drawImage(emblemImg, 0, 0);
    x.globalCompositeOperation = "source-in";
    x.fillStyle = "#fff";
    x.fillRect(0, 0, c.width, c.height);
    emblem.map = track(new T.CanvasTexture(c));
    emblem.needsUpdate = true;
    ghost[4].map = emblem.map;
    ghost[4].needsUpdate = true;
  }
  mirror = model.clone();
  mirror.traverse((o) => { if (o.isMesh) o.material = ghost[mats.indexOf(o.material)]; });
  mirror.scale.y = -1;
  mirror.position.y = -2.6;
  sc.add(mirror);
  mlid = mirror.getObjectByName("lid");
  buildCracks();
  ready = true;
  raf = requestAnimationFrame(frame);

  // Vignettes des caisses rendues depuis le même modèle.
  function renderThumbs(colors) {
    const prevRot = model.rotation.y, out = [];
    model.rotation.y = -0.35;
    const save = mirror.visible;
    mirror.visible = false;
    colors.forEach((col) => {
      paint3(col);
      re.render(sc, cam);
      const v = document.createElement("canvas");
      v.width = 208; v.height = 126;
      const W = re.domElement.width, H = re.domElement.height;
      v.getContext("2d").drawImage(re.domElement, W * 0.14, H * 0.29, W * 0.72, H * 0.5 * 1.05, 0, 0, 208, 126);
      out.push(v.toDataURL());
    });
    mirror.visible = save;
    model.rotation.y = prevRot;
    return out;
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    window.removeEventListener("pointerdown", onPointer);
    [chestCanvas, pickCanvas, bgCanvas].forEach((c) => c.removeEventListener("webglcontextlost", lost));
    vid.pause();
    vid.removeAttribute("src");
    vid.load();
    const freeMat = (m) => { if (!m) return; ["map"].forEach((k) => m[k]?.dispose?.()); m.dispose?.(); };
    const freeTree = (root) => root.traverse((o) => {
      if (o.geometry && o.geometry !== shardG && o.geometry !== unit) o.geometry.dispose();
      [].concat(o.material || []).forEach(freeMat);
    });
    [sc, ps, es, bs].forEach(freeTree);
    [armor, plate, edge, neon, emblem, ...ghost, dark, glow, lip, steel, wood, grip].forEach(freeMat);
    shards.forEach((d) => sc.remove(d.m));
    shardG.dispose();
    unit.dispose();
    envRT.dispose();
    envRT2.dispose();
    disposables.forEach((d) => { try { d.dispose?.(); } catch { /* déjà libéré */ } });
    [re, pr, br].forEach((r) => { try { r.forceContextLoss(); } catch { /* ignoré */ } });
  }

  return {
    setPhase: (p) => { state.phase = p; },
    setHits: (n) => { state.hits = n; },
    setOpen: (o) => { state.open = o; },
    setRays: (v, color) => { state.rays = v; if (color) state.rayColor = color; },
    setTint: (c) => { state.tinted = c || null; },
    setCaseColor: (c) => { state.sel = c; },
    setPicked: (v) => { state.picked = v; },
    setPick: (on) => pickCanvas.classList.toggle("on", !!on),
    swing: () => { if (!reduced()) tSwing = performance.now(); },
    burst, wave, renderThumbs, dispose,
  };
}
