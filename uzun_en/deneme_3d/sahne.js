import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { TTFLoader } from 'three/addons/loaders/TTFLoader.js';
import { Font } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const W = 1080, H = 1920, FPS = 30;
const Z = await (await fetch('zaman.json')).json();
const C = Object.fromEntries(Z.cumle.map(c => [c.ad, c]));
const kel = (ad, w, n = 0) => C[ad].kelime.filter(k => k[0].toLowerCase().startsWith(w))[n][1];
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, t) => { const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const geri = x => { x = cl(x); const c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
function rnd(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- çizici ---------- */
const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
R.setSize(W, H, false); R.setClearColor(0, 0);
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
const ortam = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture;
const font3 = new Font(await new Promise((o, h) => new TTFLoader().load('Anton-Regular.ttf', o, undefined, h)));
const tuval = document.getElementById('t'); tuval.width = W; tuval.height = H;
const g = tuval.getContext('2d');
for (const [ad, y] of [['Anton', 'Anton-Regular.ttf'], ['IX', 'Inter-ExtraBold.otf'], ['IB', 'Inter-Bold.otf']]) document.fonts.add(await new FontFace(ad, `url(${y})`).load());

const std = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.5, ...o });
const GOLGE = m => { m.castShadow = m.receiveShadow = true; return m; };
const yumusak = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), r = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.4, 'rgba(255,255,255,.42)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();

function kur(o = {}) {                       // sahne + ışık + kamera
  const s = new THREE.Scene(); s.environment = ortam; s.environmentIntensity = o.ortam ?? 0.55;
  const ana = new THREE.DirectionalLight(0xfff1dc, o.ana ?? 2.6); ana.position.set(4, 9, 6); ana.castShadow = true;
  Object.assign(ana.shadow.camera, { left: -5, right: 5, top: 6, bottom: -5, near: 1, far: 26 }); ana.shadow.mapSize.set(2048, 2048); ana.shadow.radius = 6; ana.shadow.bias = -0.0006; ana.shadow.normalBias = 0.02;
  const arka = new THREE.DirectionalLight(0x7fb2ff, 1.6); arka.position.set(-5, 5, -6);
  s.add(ana, arka);
  const k = new THREE.PerspectiveCamera(32, W / H, 0.1, 80);
  return { s, ana, arka, k };
}
function bak(k, aci, y, uzak, hx, hy, hz) { k.position.set(hx + Math.sin(aci) * uzak, y, hz + Math.cos(aci) * uzak); k.lookAt(hx, hy, hz); }

/* ---------- pirinç kâsesi ---------- */
function kase(tohum = 5) {
  const G = new THREE.Group(), r = rnd(tohum);
  const p = [[0, 0], [.62, 0], [.64, .1], [.6, .16], [.95, .3], [1.32, .66], [1.55, 1.12], [1.6, 1.2], [1.52, 1.2], [1.26, .72], [.9, .38], [0, .3]].map(q => new THREE.Vector2(...q));
  const egri = new THREE.SplineCurve(p.slice(3, 8)).getPoints(28), ic = new THREE.SplineCurve(p.slice(8)).getPoints(20);
  G.add(GOLGE(new THREE.Mesh(new THREE.LatheGeometry([...p.slice(0, 3), ...egri, ...ic], 96), std(0x1f4a9c, { roughness: .22, clearcoat: 1, clearcoatRoughness: .08, side: THREE.DoubleSide }))));
  const kenar = new THREE.Mesh(new THREE.TorusGeometry(1.565, .035, 12, 120), std(0xffc23a, { metalness: .9, roughness: .25 })); kenar.rotation.x = Math.PI / 2; kenar.position.y = 1.205; G.add(kenar);
  const yuk = q => 1.12 + .82 * (1 - (q / 1.45) ** 2);
  const kubbe = []; for (let i = 0; i <= 24; i++) { const q = 1.44 * i / 24; kubbe.push(new THREE.Vector2(q, yuk(q) - .07)); }
  const alt = GOLGE(new THREE.Mesh(new THREE.LatheGeometry(kubbe.reverse(), 64), std(0x8f7c5c, { roughness: 1, side: THREE.DoubleSide, envMapIntensity: .3 }))); G.add(alt);
  const N = 2300, t = GOLGE(new THREE.InstancedMesh(new THREE.CapsuleGeometry(.036, .25, 5, 10), std(0xffffff, { roughness: .55, clearcoat: .2, clearcoatRoughness: .4, envMapIntensity: .55 }), N));
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), o = new THREE.Vector3(), c = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const a = r() * 6.283, d = 1.36 * Math.sqrt(r()); e.set(Math.PI / 2 + (r() - .5) * .75, r() * 6.283, 0, 'YXZ'); q.setFromEuler(e);
    v.set(Math.cos(a) * d, yuk(d) - .02 + r() * .1, Math.sin(a) * d); const b = .85 + r() * .35; o.set(b, (.8 + r() * .45) * (d > 1.2 ? .7 : 1), b);
    t.setMatrixAt(i, m.compose(v, q, o)); t.setColorAt(i, c.setHSL(.105 + r() * .02, .38, .5 + r() * .2));
  }
  G.add(t); return G;
}
function buhar(s, n = 28) {
  const r = rnd(9), b = []; for (let i = 0; i < n; i++) { const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: yumusak, transparent: true, depthWrite: false, opacity: 0 })); p.renderOrder = 5; p.userData = { f: r(), x: (r() - .5) * 1.6, z: (r() - .5) * 1.2, w: r() * 6 }; s.add(p); b.push(p); }
  return (t, guc, x0 = 0, y0 = 1.8, z0 = 0, olc = 1) => b.forEach(p => { const u = p.userData, f = (t * .3 + u.f) % 1; p.position.set(x0 + (u.x * (1 - .35 * f) + Math.sin(t * 1.1 + u.w + f * 5) * .22) * olc, y0 + f * 2.7 * olc, z0 + u.z * olc); p.scale.setScalar((.7 + f * 1.5) * olc); p.material.opacity = guc * .2 * Math.sin(Math.PI * f) ** 1.2; });
}
function kar(s, n = 130) {
  const r = rnd(21), im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.03, 0), new THREE.MeshBasicMaterial({ color: 0xdff1ff, transparent: true, opacity: .95 }), n), d = [];
  for (let i = 0; i < n; i++) d.push([(r() - .5) * 5, r(), (r() - .5) * 5, .5 + r() * .9, r() * 6]); s.add(im); im.frustumCulled = false; const m = new THREE.Matrix4();
  return (t, guc) => { im.visible = guc > .01; d.forEach(([x, f, z, b, w], i) => { const y = 6.5 - ((f + t * .16 * b) % 1) * 7; m.makeScale(b * guc, b * guc, b * guc).setPosition(x + Math.sin(t + w) * .2, y, z); im.setMatrixAt(i, m); }); im.instanceMatrix.needsUpdate = true; };
}
function tahta(s, r = 1.8) { const a = GOLGE(new THREE.Mesh(new THREE.CylinderGeometry(r, r * .97, .22, 96), std(0x9a6236, { roughness: .55, clearcoat: .3 }))); a.position.y = -.11; const b = new THREE.Mesh(new THREE.CylinderGeometry(r * .93, r * .93, .012, 96), std(0xb0753f, { roughness: .6 })); b.receiveShadow = true; b.position.y = .001; s.add(a, b);
  const y = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: .4 })); y.rotation.x = -Math.PI / 2; y.position.y = -.22; y.receiveShadow = true; s.add(y); }
const ALTIN = () => std(0xffc02e, { metalness: .55, roughness: .24, clearcoat: .6 });
function yazi3(metin, boy, gen) { const ge = new TextGeometry(metin, { font: font3, size: boy, depth: boy * .26, curveSegments: 10, bevelEnabled: true, bevelThickness: boy * .035, bevelSize: boy * .022, bevelSegments: 4 }); ge.computeBoundingBox(); const b = ge.boundingBox; ge.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, -(b.min.z + b.max.z) / 2); const k = gen ? gen / (b.max.x - b.min.x) : 1; ge.scale(k, k, k); return GOLGE(new THREE.Mesh(ge, ALTIN())); }

/* ---------- 1. sahne: kâse, 15 kişi, –18% ---------- */
const A = (() => {
  const S = kur(), { s, ana, arka, k } = S; tahta(s); const b = kase(); s.add(b);
  const bh = buhar(s), kr = kar(s), piyon = [], r = rnd(3);
  const gv = new THREE.LatheGeometry([[0, 0], [.2, 0], [.21, .05], [.15, .12], [.09, .34], [.075, .42], [0, .44]].map(q => new THREE.Vector2(...q)), 28), ba = new THREE.SphereGeometry(.13, 24, 18);
  for (let i = 0; i < 15; i++) { const G = new THREE.Group(), mt = std([0xffcd32, 0x6db3ff, 0xf2f4fb][i % 3], { roughness: .3, clearcoat: .6 }); const h = GOLGE(new THREE.Mesh(ba, mt)); h.position.y = .5; G.add(GOLGE(new THREE.Mesh(gv, mt)), h); const sr = Math.floor(i / 5); G.position.set((i % 5 - 2) * .62, 2.2, -1.2 - sr * .4); G.traverse(q => { q.castShadow = false; }); s.add(G); piyon.push(G); }
  const y18 = yazi3('–18%', 1, 2.7); y18.position.set(0, 3.05, .2); y18.castShadow = false; s.add(y18);
  const t15 = kel('kase', '15'), tc = kel('kase', 'cooled'), tr = kel('kase', 'reheated'), t18 = kel('kase', '18');
  S.kare = t => {
    const sog = ss(tc - .3, tc + .6, t) * (1 - ss(tr - .1, tr + .6, t));
    ana.color.setRGB(lerp(1, .55, sog), lerp(.93, .78, sog), lerp(.84, 1, sog)); ana.intensity = lerp(2.7, 2.1, sog); s.environmentIntensity = lerp(.55, .45, sog);
    bh(t + 3, (1 - ss(tc - .4, tc + .2, t)) + ss(tr, tr + .8, t) * 1.1); kr(t, sog);
    piyon.forEach((p, i) => { const a = geri((t - t15 + .15 - i * .045) / .4), c = ss(tc - .1 + i * .02, tc + .35 + i * .02, t); p.scale.setScalar(Math.max(.001, .85 * a * (1 - c))); p.position.y = 2.08 + Math.floor(i / 5) * .5 + Math.sin(t * 2.4 + i) * .025; });
    const q = geri((t - t18 + .05) / .55) * (1 - ss(C.kase.son - .25, C.kase.son + .05, t)); y18.visible = q > .01; y18.scale.setScalar(Math.max(.001, q)); y18.rotation.y = Math.sin((t - t18) * 1.1) * .28 - .08; y18.position.y = 3.02 + Math.sin(t * 1.6) * .05;
    b.rotation.y = t * .1; const d = ss(C.kase.son - .35, C.kase.son + .6, t) ** 1.6;                               // sonda pirinç tanelerine dalış
    bak(k, lerp(-.32, .3, t / 11), lerp(5.2, 2.7, d), lerp(14.2 - t * .09, 1.2, d), 0, lerp(1.75, 1.9, d), 0);
    const ol = 1 - .0; k.fov = 32 * ol; k.updateProjectionMatrix();
  };
  S.zemin = t => { const c = ss(tc - .3, tc + .6, t) * (1 - ss(tr - .1, tr + .6, t)); return [karis('#3a2a3c', '#12365e', c), karis('#0e1730', '#081832', c)]; };
  return S;
})();

/* ---------- 2. sahne: nişasta zincirleri ---------- */
const N = (() => {
  const S = kur({ ortam: .7, ana: 2.2 }), { s, ana, arka, k } = S, r = rnd(77), Q = 26, J = 30, RB = .105;
  const G = new THREE.Group(); s.add(G);
  // sıkı tanecik: altıgen dizilimde, zincir boyunca komşu kalan boncuklar
  const kafes = []; const a = .2; for (let y = -8; y <= 8; y++) for (let z = -8; z <= 8; z++) for (let x = -8; x <= 8; x++) kafes.push([(x + ((y + z) & 1) * .5) * a, y * a * .82, (z + (y & 1) * .33) * a * .87, y, z, x]);
  kafes.sort((p, q) => Math.hypot(p[0], p[1] * .86, p[2]) - Math.hypot(q[0], q[1] * .86, q[2])); const sec = kafes.slice(0, Q * J);
  sec.sort((p, q) => p[3] - q[3] || (p[3] & 1 ? q[4] - p[4] : p[4] - q[4]) || ((p[3] + p[4]) & 1 ? q[5] - p[5] : p[5] - q[5]));
  const Z1 = [], Z2 = [], Z3 = [], faz = []; const serbest = i => i % 13 >= 9, kr = []; for (let i = 0; i < Q; i++) if (!serbest(i)) kr.push(i);
  for (let i = 0; i < Q; i++) {
    const yon = [r() * 6.283, (r() - .5) * 1.4], on1 = [9, 10, 22, 24].indexOf(i), c = on1 >= 0 ? [on1 % 2 ? .95 : -.95, [1.05, .35, -.4, -1.1][on1], 1.0] : [(r() - .5) * 2.3, ((i + .5) / Q - .5) * 3.1, (r() - .6) * 2.0], A1 = 1.2 + r(), f1 = .18 + r() * .14, p1 = r() * 6, A2 = .8 + r() * .7, f2 = .12 + r() * .16, p2 = r() * 6;
    let p = [0, 0, 0]; const L = [];
    for (let j = 0; j < J; j++) { const th = yon[0] + A1 * Math.sin(j * f1 + p1), ph = yon[1] + A2 * Math.sin(j * f2 + p2); L.push([...p]); p = [p[0] + .178 * Math.cos(th) * Math.cos(ph), p[1] + .178 * Math.sin(ph), p[2] + .178 * Math.sin(th) * Math.cos(ph)]; }
    const o = [0, 1, 2].map(n => L.reduce((t, q) => t + q[n], 0) / J);
    const s1 = sec.slice(i * J, i * J + J); faz.push(r() * 6);
    for (let j = 0; j < J; j++) {
      Z1.push(s1[j].slice(0, 3)); const q = [0, 1, 2].map(n => c[n] + L[j][n] - o[n]); q[0] = 1.7 * Math.tanh(q[0] / 1.7); q[1] = 1.8 * Math.tanh(q[1] / 1.8); Z2.push(q);
      if (serbest(i)) { const yn = i % 2 ? 1 : -1; Z3.push([q[0] * .45 + yn * 1.5, q[1] * .95, q[2] * .5 - .9]); }
      else { const n = kr.indexOf(i), h = n >> 1, kol = h % 3, sat = Math.floor(h / 3), ac = j * .62 + (n & 1) * Math.PI + h; Z3.push([(kol - 1) * .56 + (sat & 1 ? .14 : -.14) + Math.cos(ac) * .15, (j - 14.5) * .1, (sat - 1) * .5 + Math.sin(ac) * .15]); }
    }
  }
  const bon = GOLGE(new THREE.InstancedMesh(new THREE.SphereGeometry(RB, 20, 14), std(0xffffff, { roughness: .3, clearcoat: .7, clearcoatRoughness: .2 }), Q * J)); bon.frustumCulled = false; G.add(bon);
  for (let i = 0; i < Q * J; i++) bon.setColorAt(i, new THREE.Color(1, 1, 1));
  const bal = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), std(0xbfe3ff, { transparent: true, opacity: .22, roughness: .05, clearcoat: 1 }), 46), bd = []; for (let i = 0; i < 46; i++) bd.push([(r() - .5) * 4.4, r(), -2.4 + r() * 3.4, .04 + r() * .12, .6 + r() * .9]); bal.frustumCulled = false; s.add(bal);
  // enzim: ağzı açılıp kapanan iki yarım küre
  const enz = []; for (let i = 0; i < 4; i++) { const E = new THREE.Group(), mt = std(0xff6a55, { roughness: .28, clearcoat: .8, side: THREE.DoubleSide }), yk = new THREE.SphereGeometry(.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), ds = new THREE.CircleGeometry(.4, 32), im = std(0x7c1f1c, { roughness: .8, side: THREE.DoubleSide });
    const ust = new THREE.Group(), alt = new THREE.Group(); const u1 = GOLGE(new THREE.Mesh(yk, mt)), u2 = new THREE.Mesh(ds, im); u2.rotation.x = Math.PI / 2; ust.add(u1, u2); const l1 = GOLGE(new THREE.Mesh(yk, mt)), l2 = new THREE.Mesh(ds, im); l1.rotation.x = Math.PI; l2.rotation.x = Math.PI / 2; alt.add(l1, l2);
    for (const z of [-.2, .2]) { const g1 = new THREE.Mesh(new THREE.SphereGeometry(.075, 16, 12), std(0xffffff, { roughness: .2 })), g2 = new THREE.Mesh(new THREE.SphereGeometry(.04, 12, 10), std(0x10131f, { roughness: .1 })); g1.position.set(.17, .29, z); g2.position.set(.22, .315, z * 1.08); ust.add(g1, g2); }
    E.add(ust, alt); E.userData = { ust, alt }; s.add(E); enz.push(E); }
  const hedefZ = [9, 10, 22, 24], tE = C.enzim.bas, tY = kel('enzim', 'enzymes') - .3, tG = kel('enzim', 'raise') - .2, tSis = kel('nisasta', 'swell') - .2, tKr = kel('kristal', 'cools,') - .1, tKs = kel('kristal', 'tight') + .5, tD = C.diren.bas;
  const v = new THREE.Vector3(), m = new THREE.Matrix4(), c1 = new THREE.Color(), SICAK = new THREE.Color(0xf3cf86), BUZ = new THREE.Color(0x8fd0ff), SEKER = new THREE.Color(0xffb400), DOGAL = new THREE.Color(0xf4ead6);
  const KOP = 12, yer = (i, j, t, o) => {
    const n = i * J + j, a1 = ss(tSis + .02 * (i % 7) + (J - j) * .01, tSis + 2.1 + .03 * (i % 7), t), sis = 1 + .28 * ss(tSis - .4, tSis + .6, t);
    let x = lerp(Z1[n][0] * sis, Z2[n][0], a1), y = lerp(Z1[n][1] * sis, Z2[n][1], a1), z = lerp(Z1[n][2] * sis, Z2[n][2], a1);
    const kk = ss(tKr + (i % 6) * .28, tKr + 2.4 + (i % 6) * .36, t); if (kk > 0) { let [u, w, q] = Z3[n]; if (serbest(i)) { u *= 1 + 1.1 * ss(tD - .8, tD + .5, t); } else { const b = (t - tKr) * .34, cb = Math.cos(b), sb = Math.sin(b); [u, q] = [u * cb + q * sb, q * cb - u * sb]; } x = lerp(x, u, kk); y = lerp(y, w, kk); z = lerp(z, q, kk); }
    const sal = a1 * (serbest(i) ? 1 : 1 - kk); x += Math.sin(t * 1.5 + faz[i] + j * .22) * .085 * sal; y += Math.cos(t * 1.25 + faz[i] * 2 + j * .19) * .085 * sal; z += Math.sin(t * 1.1 + j * .3 + faz[i]) * .07 * sal;
    return o.set(x, y, z);
  };
  const kes = (e, t) => J - 1 - KOP * cl((t - tY - .7 - e * .12) / (C.enzim.son - tY - 1.1));
  S.etiket = {}; const son = new THREE.Vector3(), on = new THREE.Vector3(), kopY = new THREE.Vector3();
  S.kare = t => {
    const sog = ss(tKr - .2, tKs, t), don = .22 * Math.sin(t * .35) + sog * ss(tKr, tKs, t) * .0; G.rotation.y = (t - 19) * .06 * (1 - ss(tKr, tKr + 2, t)) - 1.3 * (1 - ss(C.nisasta.bas - .5, tSis + 1.6, t));
    ana.color.setRGB(lerp(1, .72, sog), lerp(.9, .88, sog), lerp(.74, 1, sog)); arka.color.setRGB(lerp(1, .45, sog), lerp(.55, .7, sog), lerp(.35, 1, sog));
    G.updateMatrixWorld(); let sekerY = null;
    for (let i = 0; i < Q; i++) { const e = hedefZ.indexOf(i), kn = e >= 0 ? kes(e, t) : 99, buz = serbest(i) ? 0 : ss(tKr + 1.6 + (i % 6) * .3, tKs + .3, t);
      for (let j = 0; j < J; j++) {
        yer(i, j, t, v); let b = 1; c1.copy(SICAK).lerp(DOGAL, serbest(i) ? sog * .6 : 0).lerp(BUZ, buz);
        if (j > kn) { const dt = (j - kn) * (C.enzim.son - tY - 1.1) / KOP; v.x += Math.sin(j * 2.4 + e) * .5 * cl(dt) + dt * .12 * (e % 2 ? 1 : -1); v.y -= .25 * dt + .42 * dt * dt; v.z += cl(dt) * .5; b = 1.25 * (1 - ss(3.0, 3.6, dt)) * (t > tKr + 1 ? 0 : 1); c1.copy(SEKER); if (j === J - 5 && e === 1) { sekerY = kopY.copy(v); G.localToWorld(sekerY); } }
        b = Math.max(b, .0001); m.makeScale(b, b, b).setPosition(v); bon.setMatrixAt(i * J + j, m); bon.setColorAt(i * J + j, c1);
      } }
    bon.instanceMatrix.needsUpdate = bon.instanceColor.needsUpdate = true;
    const kay = ss(tSis, tSis + 1, t) * (1 - ss(tKr, tKr + 1.6, t)); bal.visible = kay > .01; bd.forEach(([x, f, z, b, h], i) => { const y = -4 + ((f + t * .2 * h) % 1) * 8; m.makeScale(b * kay, b * kay, b * kay).setPosition(x + Math.sin(t * 2 + i) * .08, y, z); bal.setMatrixAt(i, m); }); bal.instanceMatrix.needsUpdate = true;
    enz.forEach((E, e) => {
      const gel = ss(tY - .25 + e * .1, tY + .75 + e * .12, t), git = ss(tKr - .6, tKr + .7, t), yn = e % 2 ? 1 : -1, u = E.userData;
      let ag;
      if (t < tD - .6) {
        const i = hedefZ[e], kn = kes(e, t); yer(i, Math.floor(kn), t, son); yer(i, Math.max(0, Math.floor(kn) - 2), t, on); const kr1 = kn % 1; yer(i, Math.min(J - 1, Math.floor(kn) + 1), t, v); son.lerp(v, kr1); G.localToWorld(son); G.localToWorld(on);
        const dx = on.x - son.x, dy = on.y - son.y; E.position.set(lerp(yn * 4.2, son.x - Math.sign(dx || 1) * .16, gel), lerp((e - 1.5) * 1.1, son.y, gel), lerp(1.6, Math.max(son.z + .25, .9), gel)); E.position.x = cl(E.position.x, gel < 1 ? -9 : -1.4, gel < 1 ? 9 : 1.4) + git * yn * 5; E.rotation.set(0, dx >= 0 ? -.45 : Math.PI + .45, cl(Math.atan2(dy, Math.abs(dx) + .2), -.7, .7)); ag = .16 + .42 * Math.abs(Math.sin(t * 7 + e));
      } else {                                                                              // kristale çarpıp geri seker
        const g2 = ss(tD - .3 + e * .12, tD + .7 + e * .12, t), p = ((t - tD) * .95 + e * .27) % 1, sek = Math.abs(Math.sin(Math.PI * p)), cik = ss(C.tip3.son - .4, C.tip3.son + .5, t);
        E.position.set(yn * (lerp(4.4, 1.0 + .5 * sek, g2) + cik * 3), (e < 2 ? 1.0 : -.95) + Math.sin(t * 1.3 + e) * .12, .7); E.rotation.set(0, yn < 0 ? -.35 : Math.PI + .35, Math.sin(p * 6.28) * .22 * yn); ag = .1 + .5 * sek; }
      u.ust.rotation.z = ag; u.alt.rotation.z = -ag; E.visible = gel > .001 && !(git > .99 && t < tD - .5);
    });
    const yk = ss(C.nisasta.bas - .6, C.nisasta.bas + .8, t), z1 = lerp(19, 9.3, yk), z2 = lerp(z1, 13.4, ss(tSis, tSis + 2, t)), z3 = lerp(z2, 12.3, ss(tKr + 1, tKs, t));
    bak(k, Math.sin(t * .3) * .12, Math.sin(t * .4) * .25, z3, 0, .02, 0); k.updateMatrixWorld();
    S.etiket = { nis: [.7, -.85, .75], enz: enz[1].position.toArray(), sek: sekerY && t < tKr + .3 ? sekerY.toArray() : null };
  };
  S.zemin = t => { const c = ss(tKr - .2, tKs, t); return [karis('#5a2f33', '#175080', c), karis('#170f22', '#07162f', c)]; };
  S.z = { tY, tG, tSis, tKr, tKs, tD };
  return S;
})();

/* ---------- 3. sahne: cam tüpler (1 boncuk = 0,01 g) ---------- */
const T = (() => {
  const S = kur({ ortam: .75, ana: 2.4 }), { s, k } = S, rb = .121, RT = .5, kat = .203, r = rnd(4); tahta(s, 2.0);
  const cam = () => new THREE.MeshPhysicalMaterial({ color: 0xdcecff, transparent: true, opacity: .16, roughness: .03, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
  const tup = (x, n, renk, bas, son) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(RT + .05, RT + .05, 3.3, 64, 1, true), cam()); c.position.set(x, 1.7, 0); c.renderOrder = 4; s.add(c);
    for (const y of [.06, 3.35]) { const h = GOLGE(new THREE.Mesh(new THREE.TorusGeometry(RT + .05, .035, 12, 80), std(0xffc23a, { metalness: .9, roughness: .25 }))); h.rotation.x = Math.PI / 2; h.position.set(x, y, 0); h.castShadow = false; s.add(h); }
    const im = GOLGE(new THREE.InstancedMesh(new THREE.SphereGeometry(rb, 22, 16), std(renk, { roughness: .25, clearcoat: .8 }), n)); im.frustumCulled = false; s.add(im); const m = new THREE.Matrix4(), P = [];
    for (let i = 0; i < n; i++) { const L = Math.floor(i / 12), j = i % 12, a = j < 3 ? j / 3 * 6.283 : (j - 3) / 9 * 6.283, q = j < 3 ? rb * 1.16 : rb * 3.0; P.push([x + Math.cos(a + L * .55) * q, .06 + rb + L * kat, Math.sin(a + L * .55) * q, bas + (son - bas - .5) * i / n]); }
    return { x, n, kare: t => { let say = 0; P.forEach(([px, py, pz, tt], i) => { const u = (t - tt) / .5; let y = 9; if (u >= 1) { y = py; say++; } else if (u > 0) y = u < .72 ? lerp(3.7, py, (u / .72) ** 2) : py + .12 * Math.sin(Math.PI * (u - .72) / .28); const bz = cl(u * 9, .0001, 1); m.makeScale(bz, bz, bz).setPosition(px, y, pz); im.setMatrixAt(i, m); }); im.instanceMatrix.needsUpdate = true; return say; } };
  };
  const a1 = tup(-1.12, 64, 0xf3cf86, C.tup1.bas + .45, kel('tup1', 'of') + .35), a2 = tup(1.12, 165, 0x7cc6ff, kel('tup2', 'chilled'), kel('tup2', 'grams,') + .35), t25 = kel('tup2', 'two') - .1;
  const y25 = yazi3('2.5×', 1, 1.55); y25.position.set(-1.12, 2.4, .15); y25.castShadow = false; s.add(y25);
  S.say = [0, 0]; S.kare = t => { S.say = [a1.kare(t), a2.kare(t)]; const q = geri((t - t25) / .5); y25.visible = q > .01; y25.scale.setScalar(Math.max(q, .001)); y25.rotation.y = .15 + Math.sin((t - t25) * 1.4) * .3;
    bak(k, lerp(-.2, .2, ss(C.tup1.bas - .5, C.tup2.son + .5, t)), 5.4, lerp(17.2, 16.2, ss(C.tup1.bas, C.tup2.son, t)), 0, 1.9, 0); k.updateMatrixWorld(); };
  S.zemin = () => ['#24427c', '#0a1430']; S.t25 = t25; return S;
})();

/* ---------- 4. sahne: kâse ve buzdolabı ---------- */
const F = (() => {
  const S = kur({ ortam: .6 }), { s, ana, k } = S, D = new THREE.Group(), KS = kase(8); s.add(D, KS); KS.scale.setScalar(.6);
  const zem = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: .42 })); zem.rotation.x = -Math.PI / 2; zem.receiveShadow = true; s.add(zem);
  const dis = std(0x23808c, { roughness: .32, clearcoat: .8 }), ic = std(0xc9d6e4, { roughness: .6, emissive: 0xbfdcff, emissiveIntensity: .06 }), P = (w, h, d, x, y, z, m = dis, rr = .05) => { const q = GOLGE(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, rr), m)); q.position.set(x, y, z); D.add(q); return q; };
  const GW = 2.7, GH = 3.5, GD = 1.9; P(.14, GH, GD, -GW / 2, GH / 2 + .08, 0); P(.14, GH, GD, GW / 2, GH / 2 + .08, 0); P(GW + .14, .14, GD, 0, GH + .08, 0); P(GW + .14, .2, GD, 0, .1, 0); P(GW, GH, .1, 0, GH / 2 + .08, -GD / 2 + .05, ic);
  for (const x of [-1, 1]) P(.03, GH - .2, GD - .15, x * (GW / 2 - .085), GH / 2 + .08, -.02, ic, .01); P(GW - .2, .05, GD - .3, 0, .55, 0, std(0xcfe4ff, { roughness: .1, transparent: true, opacity: .75 }), .02); P(GW - .2, .05, GD - .3, 0, 2.2, 0, std(0xcfe4ff, { roughness: .1, transparent: true, opacity: .75 }), .02);
  const kut = (w, h, d, x, y, z, c) => P(w, h, d, x, y + h / 2, z, std(c, { roughness: .4, clearcoat: .4 }), .06); kut(.42, .72, .42, -.85, 2.23, -.1, 0xf2f4fb); kut(.6, .34, .5, .05, 2.23, -.15, 0xffcd32); kut(.5, .5, .5, .82, 2.23, -.1, 0x4fa36a);
  const is = new THREE.PointLight(0xdff0ff, 6, 5, 1.6); is.position.set(0, 3.1, .5); D.add(is);
  const kapi = new THREE.Group(); kapi.position.set(-GW / 2 - .07, .08, GD / 2 + .02); const kp = GOLGE(new THREE.Mesh(new RoundedBoxGeometry(GW + .14, GH + .07, .16, 5, .06), dis)); kp.position.set(GW / 2 + .07, GH / 2, .08); const ki = new THREE.Mesh(new RoundedBoxGeometry(GW - .2, GH - .25, .06, 3, .03), ic); ki.position.set(GW / 2 + .07, GH / 2, -.02); const kol = GOLGE(new THREE.Mesh(new THREE.CapsuleGeometry(.05, 1.1, 6, 16), std(0xffc23a, { metalness: .9, roughness: .25 }))); kol.position.set(GW - .2, GH / 2, .26); kapi.add(kp, ki, kol); D.add(kapi);
  const bh = buhar(s), kr = kar(s, 90), hid = kel('adim', 'refrigerate'), thr = kel('adim', 'two'), eat = kel('adim', 'eat'), reh = kel('adim', 'reheat'), coo = kel('adim', 'cool');
  S.z = { hid, eat, reh, coo };
  S.kare = t => {
    const gir = ss(hid - .1, hid + .9, t) * (1 - ss(eat + .35, eat + 1.25, t)), ac = ss(hid - .9, hid - .1, t) * (1 - ss(thr + .1, thr + .75, t)) + ss(eat - .25, eat + .45, t) * (1 - ss(reh - .55, reh + .1, t)), sic = ss(reh, reh + .9, t), sog = ss(coo, coo + .7, t) * (1 - ss(reh - .5, reh + .2, t));
    kapi.rotation.y = -ac * 1.92; D.position.z = -1.7; const zy = lerp(1.35, -1.75, gir); KS.position.set(0, .0 + ss(0, .35, gir) * .58, zy); KS.rotation.y = t * .25; KS.visible = !(gir > .99 && ac < .01);
    ana.color.setRGB(lerp(1, .8, sog), lerp(.92, .9, sog), lerp(.82, 1, sog)); is.intensity = 1.9 * ac + .3; bh(t, (1 - ss(coo - .1, coo + .6, t)) + sic * 1.5, 0, 1.1, 1.35, .72); kr(t, sog * (1 - gir) * .9);
    bak(k, lerp(.34, .06, ss(C.bonus.bas, C.adim.son, t)), 3.9, 16.2, 0, 1.93, -.2); k.updateMatrixWorld();
  };
  S.zemin = t => { const c = ss(coo, coo + .7, t) * (1 - ss(reh - .4, reh + .4, t)); return [karis('#4a3140', '#1b4a80', c), karis('#0f1528', '#081731', c)]; };
  return S;
})();

/* ---------- 2B katman ---------- */
function karis(a, b, t) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], t))).join()})`; }
function kontur(m, x, y, renk, k = 14) { g.lineJoin = 'round'; g.lineWidth = k; g.strokeStyle = 'rgba(6,11,26,.92)'; g.strokeText(m, x, y); g.fillStyle = renk; g.fillText(m, x, y); }
function baslik(t, bas, son, s1, s2, b1 = 138, b2 = 150) {
  if (t < bas || t > son) return; const a = ss(bas, bas + .25, t) * (1 - ss(son - .25, son, t)), q = geri((t - bas) / .4);
  g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 24; g.shadowOffsetY = 8;
  const sig = (m, b) => { g.font = `${b}px Anton`; const w = g.measureText(m).width; if (w > 970) g.font = `${b * 970 / w}px Anton`; };
  g.translate(W / 2, 0); g.save(); g.translate(0, 270); g.scale(lerp(.8, 1, q), lerp(.8, 1, q)); sig(s1, b1); kontur(s1, 0, 0, '#fff'); g.restore();
  if (s2) { const q2 = geri((t - bas - .12) / .4); g.save(); g.translate(0, 440); g.scale(lerp(.8, 1, q2), lerp(.8, 1, q2)); sig(s2, b2); kontur(s2, 0, 0, '#ffcd32'); g.restore(); } g.restore();
}
function hap(m, x, y, a, o = {}) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `${o.b ?? 32}px IX`; const w = g.measureText(m).width + (o.p ?? 34) * 2, h = (o.b ?? 32) * 1.9; g.fillStyle = o.z ?? 'rgba(10,20,46,.88)'; g.strokeStyle = o.k ?? 'rgba(255,205,50,.85)'; g.lineWidth = 3; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.stroke(); g.fillStyle = o.r ?? '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(m, x, y + 2); g.restore(); return w; }
const iz = new THREE.Vector3(); const pik = (p, k) => { iz.set(...p).project(k); return [(iz.x + 1) / 2 * W, (1 - iz.y) / 2 * H]; };
function etiket(m, p, k, dx, dy, a, renk) { if (!p || a <= 0) return; const [x, y] = pik(p, k); const lx = cl(x + dx, 190, W - 190), ly = y + dy; g.save(); g.globalAlpha = a; g.strokeStyle = renk; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.lineTo(lx, ly); g.stroke(); g.fillStyle = renk; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); g.restore(); hap(m, lx, ly, a, { k: renk, b: 34 }); }
// altyazı: 2–4 kelimelik parçalar, söylenen kelime sarı
const PARCA = []; Z.cumle.forEach(c => { let p = []; const at = () => { if (p.length) PARCA.push(p); p = []; }; c.kelime.forEach((w, i) => { p.push(w); const u = p.map(q => q[0]).join(' ').length; const s = c.kelime[i + 1]; if (/[,.]$/.test(w[0]) || !s || p.length >= 4 || u + s[0].length > 21) at(); }); });
for (let i = PARCA.length - 1; i > 0; i--) if (PARCA[i].length === 1 && PARCA[i][0][0].length < 9 && !/[,.]$/.test(PARCA[i - 1].at(-1)[0])) { PARCA[i - 1].push(...PARCA[i]); PARCA.splice(i, 1); }
function altyazi(t) {
  const i = PARCA.findIndex((p, n) => t >= p[0][1] - .06 && t < Math.min(p.at(-1)[2] + .35, PARCA[n + 1]?.[0][1] - .06 || 1e9)); if (i < 0) return; const p = PARCA[i], q = geri((t - p[0][1] + .06) / .22);
  g.save(); g.font = '66px IX'; g.textBaseline = 'alphabetic'; const bos = g.measureText(' ').width, sat = [[]]; let w = 0; p.forEach(k => { const u = g.measureText(k[0]).width; if (w + u > 930 && sat.at(-1).length) { sat.push([]); w = 0; } sat.at(-1).push([k, u]); w += u + bos; });
  g.translate(W / 2, 1478); g.scale(lerp(.92, 1, q), lerp(.92, 1, q));
  sat.forEach((s, n) => { let x = -(s.reduce((a, b) => a + b[1], 0) + bos * (s.length - 1)) / 2; s.forEach(([k, u]) => { g.textAlign = 'left'; kontur(k[0], x, n * 84, t >= k[1] - .03 && t < k[2] ? '#ffcd32' : '#fff', 13); x += u + bos; }); }); g.restore();
}

const GECIS = .5;
const BOLUM = [[A, 0, C.nisasta.bas - .25], [N, C.nisasta.bas - .25, C.tup1.bas - .25], [T, C.tup1.bas - .25, C.bonus.bas - .3], [F, C.bonus.bas - .3, 1e9]];
function sahneCiz(S, t, alfa) { S.kare(t); const [u, a] = S.zemin(t); g.save(); g.globalAlpha = alfa; const r = g.createRadialGradient(W / 2, 960, 60, W / 2, 960, 1250); r.addColorStop(0, u); r.addColorStop(1, a); g.fillStyle = r; g.fillRect(0, 0, W, H); R.render(S.s, S.k); g.drawImage(R.domElement, 0, 0); g.restore(); }
function ciz(t) {
  g.globalAlpha = 1; g.clearRect(0, 0, W, H); const i = BOLUM.findIndex(b => t < b[2]); const [S, b0] = BOLUM[i], gc = i ? cl((t - b0 + GECIS / 2) / GECIS) : 1, sn = BOLUM[i + 1];
  if (i && gc < 1) { sahneCiz(BOLUM[i - 1][0], t, 1); sahneCiz(S, t, ss(0, 1, gc)); } else if (sn && t > b0 && t > BOLUM[i][2] - GECIS / 2) { sahneCiz(S, t, 1); sahneCiz(sn[0], t, ss(0, 1, (t - BOLUM[i][2] + GECIS / 2) / GECIS)); } else sahneCiz(S, t, 1);
  // üst ve alt karartma: yazılar okunur kalsın
  for (const [y0, y1, a] of [[0, 620, .55], [1920, 1250, .72]]) { const k = g.createLinearGradient(0, y0, 0, y1); k.addColorStop(0, `rgba(5,9,22,${a})`); k.addColorStop(1, 'rgba(5,9,22,0)'); g.fillStyle = k; g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
  const n = N.z, bs = C.nisasta.bas - .3, ts = C.tup1.bas - .3, fs = C.bonus.bas - .3;
  baslik(t, -.5, bs, 'COOLED RICE:', 'SMALLER SPIKE?'); baslik(t, bs, n.tY - .2, 'HOT RICE:', 'STARCH LOOSENS'); baslik(t, n.tY - .2, n.tKr, 'LOOSE STARCH', 'DIGESTS FAST'); baslik(t, n.tKr, C.terim.bas - .05, 'COOLING', 'PACKS IT TIGHT'); baslik(t, C.terim.bas - .05, C.diren.bas - .1, 'RETROGRADATION', null, 150); baslik(t, C.diren.bas - .1, C.tip3.bas - .1, 'HARDER TO', 'BREAK DOWN'); baslik(t, C.tip3.bas - .1, ts, 'RESISTANT', 'STARCH, TYPE 3');
  baslik(t, ts, fs, 'RESISTANT STARCH', null, 132); baslik(t, fs, C.adim.bas - .1, 'A BONUS,', 'NOT A TREATMENT'); baslik(t, C.adim.bas - .1, C.adim.son + .25, 'DO IT SAFELY', null, 138);
  const k15 = kel('kase', '15'), k18 = kel('kase', '18'); hap('One small trial · Sonia et al. 2015', W / 2, 1352, ss(k18 + .2, k18 + .6, t) * (1 - ss(bs - .4, bs - .1, t)), { b: 32 });
  const s24 = kel('kase', 'cooled'), s24b = kel('kase', 'reheated'); hap('CHILLED 24 HOURS', W / 2, 640, ss(s24 + .1, s24 + .4, t) * (1 - ss(s24b - .25, s24b, t)), { b: 46, r: '#cfeaff', k: '#8fd0ff' }); hap('THEN REHEATED', W / 2, 640, ss(s24b, s24b + .25, t) * (1 - ss(k18 - .3, k18 - .05, t)), { b: 46, r: '#ffd9a8', k: '#ff9d4d' });
  if (t > bs + .3 && t < ts) {
    etiket('Starch grain', N.etiket.nis, N.k, 190, 130, ss(bs + .5, bs + .9, t) * (1 - ss(n.tSis, n.tSis + .4, t)), '#ffcd32');
    etiket('Enzyme', N.etiket.enz, N.k, -150, -190, ss(n.tY + .7, n.tY + 1, t) * (1 - ss(n.tG, n.tG + .3, t)), '#ff8a76'); etiket('Glucose', N.etiket.sek, N.k, 210, 90, ss(n.tG, n.tG + .3, t) * (1 - ss(n.tKr - .5, n.tKr - .2, t)), '#ffb400'); }
  if (t > ts + .3 && t < fs) { const a = ss(ts + .3, ts + .7, t) * (1 - ss(fs - .3, fs, t)), y = [T.say[0] / 100, T.say[1] / 100];
    [[-1.12, 'FRESH', y[0], '#ffdf9c', C.tup1.bas + .3], [1.12, 'CHILLED 24 H,', y[1], '#a9dcff', C.tup2.bas]].forEach(([x, ad, d, r, b]) => { const [px, ty] = pik([x, 3.5, 0], T.k), al = a * ss(b, b + .3, t); g.save(); g.globalAlpha = al; g.textAlign = 'center'; g.font = '104px Anton'; kontur(d.toFixed(2) + ' g', px, ty - 34, r); g.font = '40px IX'; kontur(ad, px, ty - (x > 0 ? 196 : 150), '#fff', 10); if (x > 0) kontur('REHEATED', px, ty - 150, '#fff', 10); g.restore(); });
    hap('Per 100 g cooked rice · Sonia et al. 2015 · 1 bead = 0.01 g', W / 2, 345, a, { b: 28 }); }
  if (t > C.adim.bas - .1) { const a = ss(C.adim.bas - .1, C.adim.bas + .3, t) * (1 - ss(C.adim.son, C.adim.son + .3, t));
    [['1', 'Cool it quickly', F.z.coo], ['2', 'Fridge within 2 h', F.z.hid], ['3', 'Eat in 3–4 days', F.z.eat], ['4', 'Reheat to steaming', F.z.reh]].forEach(([no, m, b], i) => { const x = 40 + (i % 2) * 508, y = 330 + (i >> 1) * 118, on = ss(b - .1, b + .2, t), q = 1 + .06 * Math.sin(Math.PI * cl((t - b) / .35)); g.save(); g.globalAlpha = a * lerp(.45, 1, on); g.translate(x + 246, y + 48); g.scale(q, q); g.fillStyle = on > .5 ? 'rgba(255,205,50,.96)' : 'rgba(12,24,54,.85)'; g.strokeStyle = 'rgba(255,205,50,.7)'; g.lineWidth = 3; g.beginPath(); g.roundRect(-246, -48, 492, 96, 24); g.fill(); g.stroke(); g.fillStyle = on > .5 ? '#101c38' : '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = '54px Anton'; g.fillText(no, -216, 3); g.font = '40px IX'; g.fillText(m, -166, 3); g.restore(); }); }
  altyazi(t);
  const kap = ss(C.adim.son + .2, C.adim.son + .6, t); if (kap > 0) { g.save(); g.globalAlpha = kap; g.fillStyle = '#101c38'; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.font = '132px Anton'; g.fillStyle = '#fff'; g.fillText('THE FOOD', W / 2, 860); g.fillText('ALMANAC', W / 2, 1015); g.fillStyle = '#ffcd32'; g.fillRect(W / 2 - 90, 1060, 180, 8); g.font = '44px IX'; g.fillText('Evidence over hype', W / 2, 1145); g.fillStyle = 'rgba(255,255,255,.65)'; g.font = '32px IB'; g.fillText('For education only · not medical advice', W / 2, 1215); g.restore(); }
}
window.kare = i => { ciz(i / FPS); return tuval.toDataURL('image/jpeg', .95).slice(23); };
window.toplam = Math.round(Z.sure * FPS); window.hazir = true;
