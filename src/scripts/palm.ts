/* Scène 3D signature : un cocotier procédural qu'on « élague » au scroll.
   Chapitres : 1 diagnostic · 2 sécurisation (corde) · 3 coupe (palmes sèches et noix tombent) · 4 cocotier sain.
   Tout est généré en code (aucun modèle à télécharger), DPR plafonné, rendu en pause hors écran. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

type Faller = { obj: THREE.Object3D; basePos: THREE.Vector3; baseQuat: THREE.Quaternion; endQuat: THREE.Quaternion; drift: THREE.Vector3; spin: THREE.Vector3; start: number; dur: number; groundY: number; kind: 'frond' | 'nut'; cut: THREE.Vector3 };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function pushColor(arr: number[], c: THREE.Color) { arr.push(c.r, c.g, c.b); }

function trunkGeometry(curve: THREE.CatmullRomCurve3, segs = 120, radial = 18) {
  const pos: number[] = [], col: number[] = [], idx: number[] = [];
  const light = new THREE.Color(0x9b8b74), dark = new THREE.Color(0x5e4f40), base = new THREE.Color(0x4a3e33);
  const c = new THREE.Color();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const p = curve.getPointAt(t);
    const ringWave = 0.5 + 0.5 * Math.sin(t * 190);
    let r = lerp(0.34, 0.19, Math.pow(t, 0.75));
    if (t < 0.06) r += (0.06 - t) * 3.2;
    r *= 1 + 0.045 * ringWave;
    c.copy(dark).lerp(light, ringWave * 0.8 + 0.1).lerp(base, clamp(1 - t * 6) * 0.6);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      pos.push(p.x + Math.cos(a) * r, p.y, p.z + Math.sin(a) * r);
      const shade = 0.85 + 0.15 * Math.cos(a - 0.8);
      col.push(c.r * shade, c.g * shade, c.b * shade);
    }
  }
  for (let i = 0; i < segs; i++) for (let j = 0; j < radial; j++) {
    const a = i * (radial + 1) + j, b = a + radial + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Une palme : rachis + folioles, le long de +X, origine à la base. */
function frondGeometry(opts: { length: number; rise: number; droop: number; leaflet: number; dry: boolean; seed: number; ragged?: number }) {
  const { length, rise, droop, leaflet, dry, seed, ragged = 0 } = opts;
  const rand = rng(seed);
  const rachisPt = (u: number) => new THREE.Vector3(u * length, (rise * u - droop * u * u) * length, 0);
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 16; i++) pts.push(rachisPt(i / 16));
  const curve = new THREE.CatmullRomCurve3(pts);
  const rachis = new THREE.TubeGeometry(curve, 24, dry ? 0.03 : 0.035, 5, false);
  rachis.deleteAttribute('uv');
  const rc: number[] = [];
  const rCol = new THREE.Color(dry ? 0x6b5a44 : 0x7a9a3e);
  for (let i = 0; i < rachis.attributes.position.count; i++) pushColor(rc, rCol);
  rachis.setAttribute('color', new THREE.Float32BufferAttribute(rc, 3));

  const pos: number[] = [], col: number[] = [], idx: number[] = [];
  const cBase = new THREE.Color(dry ? 0x4e4134 : 0x2f5a26);
  const cTip = new THREE.Color(dry ? 0x9a8a6c : 0xadc95c);
  const c = new THREE.Color();
  const n = 46;
  let vi = 0;
  for (let k = 0; k < n; k++) {
    const u = 0.1 + (k / (n - 1)) * 0.88;
    const P = rachisPt(u);
    const T = rachisPt(Math.min(1, u + 0.01)).sub(rachisPt(Math.max(0, u - 0.01))).normalize();
    for (const side of [-1, 1]) {
      if (ragged && rand() < ragged) continue;
      const L = leaflet * Math.pow(Math.sin(Math.PI * (0.12 + 0.88 * u)), 0.55) * (0.85 + rand() * 0.3);
      // direction : sur le côté, vers la pointe, retombante
      const fwd = dry ? 0.25 : 0.55;
      const down = dry ? -0.9 - rand() * 0.4 : -0.25 - u * 0.35 - rand() * 0.15;
      const dir = new THREE.Vector3(fwd, down * (dry ? 1 : 0.6), side).normalize();
      const width = T.clone().multiplyScalar(L * 0.07);
      const segs = 4;
      const sag = dry ? 0.08 : 0.18;
      for (let s = 0; s <= segs; s++) {
        const f = s / segs;
        const p = P.clone().addScaledVector(dir, L * f);
        p.y -= sag * L * f * f;
        const w = Math.sin(Math.PI * Math.min(1, 0.15 + f * 0.95)) * (1 - f * 0.4);
        const a = p.clone().addScaledVector(width, w);
        const b = p.clone().addScaledVector(width, -w);
        pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
        c.copy(cBase).lerp(cTip, f * 0.85 + rand() * 0.1);
        if (!dry) c.lerp(new THREE.Color(0x5f7f2c), u * 0.35);
        pushColor(col, c); pushColor(col, c);
      }
      for (let s = 0; s < segs; s++) {
        const a = vi + s * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
      vi += (segs + 1) * 2;
    }
  }
  const leaves = new THREE.BufferGeometry();
  leaves.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  leaves.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  leaves.setIndex(idx);
  leaves.computeVertexNormals();
  rachis.computeVertexNormals();
  const merged = mergeGeometries([rachis.toNonIndexed(), leaves.toNonIndexed()], false)!;
  merged.computeVertexNormals();
  return merged;
}

function groundTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, 'rgba(46,92,58,1)');
  grd.addColorStop(0.45, 'rgba(28,66,44,.85)');
  grd.addColorStop(1, 'rgba(15,42,30,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Rend la main au navigateur entre deux blocs de construction : aucune tâche longue, le scroll reste fluide.
const yieldToMain = () => new Promise<void>((r) => {
  const sch = (globalThis as any).scheduler;
  if (sch?.yield) sch.yield().then(r); else setTimeout(r, 0);
});

export async function initPalm(root: HTMLElement): Promise<(() => void) | null> {
  const stage = root.querySelector<HTMLElement>('[data-palm-stage]');
  if (!stage) return null;
  const coarse = matchMedia('(pointer: coarse)').matches;
  const small = () => innerWidth < 760;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  if (!renderer.getContext()) return null;
  // Plein écran : au-delà de 1,25 la différence ne se voit pas, mais le coût GPU double (écrans Retina / 4K)
  renderer.setPixelRatio(Math.min(devicePixelRatio, coarse ? 1.5 : 1.25));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.debug.checkShaderErrors = false; // évite les lectures GPU synchrones (à-coups) en production
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.className = 'palm-canvas';

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0f2a1e, 14, 34);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);

  scene.add(new THREE.HemisphereLight(0xfff1d8, 0x2a4a30, 1.35));
  const sun = new THREE.DirectionalLight(0xffd29a, 2.6);
  sun.position.set(7, 12, 5);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xff8a4a, 1.3);
  rim.position.set(-7, 5, -6);
  scene.add(rim);

  // Sol
  const groundMat = new THREE.MeshBasicMaterial({ map: groundTexture(), transparent: true, depthWrite: false });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(9, 48), groundMat);
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  // Tronc
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.18, 2.5, 0.05), new THREE.Vector3(0.55, 5.2, 0.12),
    new THREE.Vector3(0.75, 7.4, 0.15), new THREE.Vector3(0.62, 9.2, 0.1),
  ]);
  const barkMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  scene.add(new THREE.Mesh(trunkGeometry(trunkCurve), barkMat));
  const crown = trunkCurve.getPointAt(1).clone();
  await yieldToMain();

  // Bourgeon
  const bud = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), new THREE.MeshLambertMaterial({ color: 0x6d6a3a }));
  bud.position.copy(crown).add(new THREE.Vector3(0, 0.05, 0));
  bud.scale.set(1, 0.8, 1);
  scene.add(bud);

  const leafMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const dryMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });

  // Palmes vertes (vent léger)
  const golden = Math.PI * (3 - Math.sqrt(5));
  const livePivots: { pivot: THREE.Object3D; phase: number; pitch: number }[] = [];
  const LIVE = 15;
  for (let i = 0; i < LIVE; i++) {
    const pivot = new THREE.Object3D();
    pivot.position.copy(crown);
    const yaw = i * golden;
    const pitch = lerp(0.95, -0.35, i / (LIVE - 1));
    pivot.rotation.set(0, yaw, pitch, 'YXZ');
    const g = frondGeometry({ length: lerp(2.6, 3.4, (i % 5) / 4), rise: 0.35, droop: lerp(0.35, 0.85, i / LIVE), leaflet: 1.05, dry: false, seed: 10 + i });
    pivot.add(new THREE.Mesh(g, leafMat));
    scene.add(pivot);
    livePivots.push({ pivot, phase: i * 1.7, pitch });
    if (i % 3 === 2) await yieldToMain();
  }

  // Éléments à retirer : palmes sèches + noix
  const fallers: Faller[] = [];
  const DRY = 7;
  for (let i = 0; i < DRY; i++) {
    const yaw = i * golden * 1.3 + 0.6;
    const pitch = -1.15 - (i % 3) * 0.12;
    const g = frondGeometry({ length: 2.7, rise: 0.05, droop: 0.12, leaflet: 0.85, dry: true, seed: 100 + i, ragged: 0.25 });
    const mesh = new THREE.Mesh(g, dryMat);
    mesh.position.copy(crown).add(new THREE.Vector3(0, -0.15, 0));
    mesh.rotation.set(0, yaw, pitch, 'YXZ');
    scene.add(mesh);
    const dirOut = new THREE.Vector3(Math.cos(-yaw), 0, Math.sin(-yaw));
    const endQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw + 0.6, -0.04, 'YXZ'));
    fallers.push({
      obj: mesh, basePos: mesh.position.clone(), baseQuat: mesh.quaternion.clone(), endQuat,
      drift: dirOut.multiplyScalar(1.3 + (i % 3) * 0.5), spin: new THREE.Vector3(0.8, 1.4 + i * 0.2, 0.6),
      start: 0.38 + i * 0.05, dur: 0.12, groundY: 0.04 + i * 0.01, kind: 'frond',
      cut: mesh.position.clone(),
    });
    if (i % 3 === 2) await yieldToMain();
  }
  const nutGeo = new THREE.SphereGeometry(0.17, 14, 10);
  const nutMat = new THREE.MeshLambertMaterial({ color: 0x8a6a2e });
  const NUTS = 8;
  for (let i = 0; i < NUTS; i++) {
    const a = (i / NUTS) * Math.PI * 2;
    const nut = new THREE.Mesh(nutGeo, nutMat);
    nut.scale.set(1, 1.15, 1);
    nut.position.copy(crown).add(new THREE.Vector3(Math.cos(a) * 0.36, -0.35 - (i % 2) * 0.18, Math.sin(a) * 0.36));
    scene.add(nut);
    fallers.push({
      obj: nut, basePos: nut.position.clone(), baseQuat: nut.quaternion.clone(), endQuat: nut.quaternion.clone(),
      drift: new THREE.Vector3(Math.cos(a), 0, Math.sin(a)).multiplyScalar(0.8 + (i % 3) * 0.3), spin: new THREE.Vector3(2, 1, 3),
      start: 0.56 + i * 0.022, dur: 0.07, groundY: 0.19, kind: 'nut', cut: nut.position.clone(),
    });
  }

  await yieldToMain();
  // Corde orange (sécurisation)
  const ropeCurve = new THREE.CatmullRomCurve3([
    crown.clone().add(new THREE.Vector3(0.05, 0.3, 0.32)),
    crown.clone().add(new THREE.Vector3(0.25, -2, 0.55)),
    new THREE.Vector3(0.9, 3.5, 0.75), new THREE.Vector3(1.3, 0.02, 0.9),
  ]);
  const ropeGeo = new THREE.TubeGeometry(ropeCurve, 80, 0.022, 6, false);
  const rope = new THREE.Mesh(ropeGeo, new THREE.MeshLambertMaterial({ color: 0xff6b1a, emissive: 0xff5a00, emissiveIntensity: 0.35 }));
  const ropeTotal = ropeGeo.index!.count;
  ropeGeo.setDrawRange(0, 0);
  scene.add(rope);

  // Anneau de coupe (signature orange)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.018, 8, 48), new THREE.MeshBasicMaterial({ color: 0xff6b1a, transparent: true, opacity: 0 }));
  scene.add(ring);

  // Sciure
  const PER = 34;
  const dustCount = DRY * PER;
  const dustPos = new Float32Array(dustCount * 3);
  const dustCol = new Float32Array(dustCount * 3);
  const dustVel: THREE.Vector3[] = [];
  const dr = rng(7);
  for (let i = 0; i < dustCount; i++) dustVel.push(new THREE.Vector3(dr() - 0.5, dr() * 0.7 + 0.1, dr() - 0.5).multiplyScalar(2.2));
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ size: coarse ? 0.07 : 0.05, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true }));
  dust.frustumCulled = false;
  scene.add(dust);
  const dustTint = new THREE.Color(0xffc777);

  // Caméra : images-clés le long du scroll
  const keys = [
    { p: 0.0, pos: [8.2, 3.2, 14.5], tgt: [0.2, 6.2, 0] },
    { p: 0.2, pos: [5.2, 4.6, 9.6], tgt: [0.4, 7.0, 0] },
    { p: 0.38, pos: [3.8, 8.6, 6.4], tgt: [0.6, 8.1, 0.1] },
    { p: 0.62, pos: [-4.4, 9.4, 5.8], tgt: [0.6, 8.0, 0.1] },
    { p: 0.84, pos: [-6.0, 6.0, 10.4], tgt: [0.4, 7.0, 0] },
    { p: 1.0, pos: [8.0, 4.2, 15.0], tgt: [0.3, 6.6, 0] },
  ];
  const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3();
  const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };

  function cameraAt(p: number) {
    let i = 0;
    while (i < keys.length - 2 && p > keys[i + 1].p) i++;
    const a = keys[i], b = keys[i + 1];
    const t = smooth(clamp((p - a.p) / (b.p - a.p)));
    camPos.copy(tmpA.fromArray(a.pos)).lerp(tmpB.fromArray(b.pos), t);
    camTgt.copy(tmpA.fromArray(a.tgt)).lerp(tmpB.fromArray(b.tgt), t);
    if (small()) {
      const dir = camPos.clone().sub(camTgt);
      camPos.copy(camTgt).addScaledVector(dir, 1.32);
      camTgt.x += 0.1;
    }
  }

  const q = new THREE.Quaternion(), qSpin = new THREE.Quaternion(), e = new THREE.Euler();
  function updateFallers(p: number) {
    let ringTarget: Faller | null = null;
    fallers.forEach((f, fi) => {
      const t = clamp((p - f.start) / f.dur);
      if (f.kind === 'frond' && p > f.start - 0.05 && p < f.start + 0.015) ringTarget = f;
      if (t <= 0) {
        f.obj.position.copy(f.basePos);
        f.obj.quaternion.copy(f.baseQuat);
      } else {
        const fall = t * t;
        f.obj.position.copy(f.basePos).addScaledVector(f.drift, smooth(t));
        f.obj.position.y = lerp(f.basePos.y, f.groundY, fall);
        if (f.kind === 'nut' && t > 0.9) f.obj.position.y += Math.sin(((t - 0.9) / 0.1) * Math.PI) * 0.25;
        e.set(f.spin.x * t * (1 - t) * 2, f.spin.y * t * (1 - t) * 2, f.spin.z * t * (1 - t) * 2);
        qSpin.setFromEuler(e);
        q.copy(f.baseQuat).slerp(f.endQuat, smooth(t)).multiply(qSpin);
        f.obj.quaternion.copy(q);
      }
      // Sciure pour les palmes
      if (f.kind === 'frond') {
        const dt = clamp((p - f.start) / 0.06);
        for (let k = 0; k < PER; k++) {
          const idx = fi * PER + k;
          const v = dustVel[idx];
          const tau = dt * (0.6 + (k % 5) * 0.1);
          dustPos[idx * 3] = f.cut.x + v.x * tau;
          dustPos[idx * 3 + 1] = f.cut.y + v.y * tau - 3 * tau * tau;
          dustPos[idx * 3 + 2] = f.cut.z + v.z * tau;
          const alpha = dt > 0 && dt < 1 ? Math.sin(dt * Math.PI) : 0;
          dustCol[idx * 3] = dustTint.r * alpha;
          dustCol[idx * 3 + 1] = dustTint.g * alpha;
          dustCol[idx * 3 + 2] = dustTint.b * alpha;
        }
      }
    });
    dustGeo.attributes.position.needsUpdate = true;
    dustGeo.attributes.color.needsUpdate = true;
    const rt = ringTarget as Faller | null;
    if (rt) {
      ring.position.copy(rt.cut);
      ring.lookAt(camera.position);
      const k = clamp(1 - Math.abs(p - (rt.start - 0.015)) / 0.035);
      (ring.material as THREE.MeshBasicMaterial).opacity = k;
      ring.scale.setScalar(0.8 + k * 0.4);
    } else {
      (ring.material as THREE.MeshBasicMaterial).opacity = 0;
    }
    // Corde
    const grow = smooth(clamp((p - 0.18) / 0.14)) * (1 - smooth(clamp((p - 0.86) / 0.1)));
    ropeGeo.setDrawRange(0, Math.floor((ropeTotal / 3) * grow) * 3);
  }

  function resize() {
    const w = stage!.clientWidth, h = stage!.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = small() ? 50 : 40;
    // Desktop : le cocotier glisse à droite pour laisser la colonne de texte respirer
    if (small()) camera.clearViewOffset();
    else camera.setViewOffset(w, h, -w * 0.16, 0, w, h);
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  resize();

  // Progression du scroll dans la section (les chapitres texte sont gérés par main.ts)
  let target = 0, current = 0;
  function readScroll() {
    const r = root.getBoundingClientRect();
    const total = root.offsetHeight - innerHeight;
    target = total > 0 ? clamp(-r.top / total) : 0;
  }

  root.addEventListener('pointermove', (ev) => {
    if (coarse) return;
    pointer.x = (ev.clientX / innerWidth - 0.5) * 2;
    pointer.y = (ev.clientY / innerHeight - 0.5) * 2;
  });

  let visible = false, raf = 0, last = 0;
  const t0 = performance.now();
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    if (coarse && now - last < 30) return; // ~30 fps suffisent sur mobile
    last = now;
    readScroll();
    current += (target - current) * (coarse ? 0.22 : 0.12);
    if (Math.abs(target - current) < 0.0005) current = target;
    const time = (now - t0) / 1000;
    livePivots.forEach(({ pivot, phase, pitch }) => {
      pivot.rotation.z = pitch + Math.sin(time * 1.2 + phase) * 0.035;
      pivot.rotation.x = Math.sin(time * 0.9 + phase * 1.3) * 0.025;
    });
    updateFallers(current);
    cameraAt(current);
    pointer.sx += (pointer.x - pointer.sx) * 0.05;
    pointer.sy += (pointer.y - pointer.sy) * 0.05;
    camera.position.copy(camPos).add(tmpA.set(pointer.sx * 0.5, -pointer.sy * 0.3, 0));
    camera.lookAt(camTgt);
    renderer.render(scene, camera);
  }
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !raf) { raf = requestAnimationFrame(frame); }
    if (!visible && raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { rootMargin: '100px' });
  io.observe(root);
  // Compilation des shaders hors du fil principal quand c'est possible (évite l'à-coup de la première image)
  await yieldToMain();
  // Un programme (shader) par tâche : on préchauffe chaque matériau dans une mini-scène qui a les mêmes
  // lumières et le même brouillard, puis on rend la main. La vraie compilation devient un simple accès au cache.
  {
    const warm = new THREE.Scene();
    warm.fog = scene.fog;
    scene.children.filter((o) => (o as THREE.Light).isLight).forEach((l) => warm.add(l.clone()));
    const seen = new Set<string>();
    const meshes: THREE.Object3D[] = [];
    scene.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.Material | undefined;
      if (!m) return;
      const key = m.type + (m as any).vertexColors + m.side + m.transparent;
      if (!seen.has(key)) { seen.add(key); meshes.push(o); }
    });
    for (const o of meshes) {
      const proxy = (o as THREE.Mesh).clone(false);
      warm.add(proxy);
      try { await renderer.compileAsync(warm, camera); } catch { /* ignoré */ }
      warm.remove(proxy);
      await yieldToMain();
    }
  }
  try { await renderer.compileAsync(scene, camera); } catch { /* compilation au premier rendu */ }
  await yieldToMain();
  stage.appendChild(renderer.domElement); // ajouté au DOM seulement une fois prêt
  // première image immédiate
  readScroll(); current = target; updateFallers(current); cameraAt(current); camera.position.copy(camPos); camera.lookAt(camTgt); renderer.render(scene, camera);
  root.classList.add('is-3d');

  return () => {
    cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose?.();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
    });
    groundMat.map?.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
