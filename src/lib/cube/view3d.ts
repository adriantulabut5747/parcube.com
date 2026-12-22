// The 3D cube: rounded cubies with glossy stickers, swipe to turn a layer,
// drag the empty space to spin the cube, and a queue for played moves.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Cube, layout, parseAlg, toRaw, fromRaw, type Move, type RawMove } from './model';

export type Finish = 'gloss' | 'matte' | 'metal' | 'glass';

export interface ViewOptions {
  n: number;
  colors: string[];
  finish?: Finish;
  lite?: boolean;
  letters?: boolean;
  /** Swipe layers (true) or only spin the cube. */
  turnable?: boolean;
  /** Allow dragging to spin the cube. */
  spinnable?: boolean;
  /** Slow idle spin and the odd random turn, for show. */
  idle?: boolean;
  /** Map model colour index to palette index (e.g. yellow on top for learning). */
  colorMap?: number[];
  /** Home sticker ids to show in grey. */
  greyed?: Set<number> | null;
  lessMotion?: boolean;
  /** Initial tilt, in radians. */
  tilt?: [number, number];
}

const LETTERS = ['W', 'R', 'G', 'Y', 'O', 'B'];
const GREY = '#55534e';

let sharedEnv: { renderer: THREE.WebGLRenderer; tex: THREE.Texture } | null = null;

function roundedRect(size: number, r: number) {
  const s = size / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-s + r, -s);
  shape.lineTo(s - r, -s);
  shape.quadraticCurveTo(s, -s, s, -s + r);
  shape.lineTo(s, s - r);
  shape.quadraticCurveTo(s, s, s - r, s);
  shape.lineTo(-s + r, s);
  shape.quadraticCurveTo(-s, s, -s, s - r);
  shape.lineTo(-s, -s + r);
  shape.quadraticCurveTo(-s, -s, -s + r, -s);
  const g = new THREE.ShapeGeometry(shape, 5);
  // UVs from 0..1 for the letter texture
  const pos = g.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) { uv[i * 2] = pos.getX(i) / size + 0.5; uv[i * 2 + 1] = pos.getY(i) / size + 0.5; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

function letterTexture(letter: string, dark: boolean) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d')!;
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, 128, 128);
  x.fillStyle = dark ? 'rgba(0,0,0,0.55)' : 'rgba(0,0,0,0.42)';
  x.font = '600 64px "Inter Tight", system-ui, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(letter, 64, 70);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// a smooth ease with a tiny settle past the target
function settle(t: number) {
  const s = 1.15;
  const u = t - 1;
  return 1 + (s + 1) * u * u * u + s * u * u;
}

interface Anim {
  raw: RawMove;
  pivot: THREE.Object3D;
  from: number;
  to: number;
  start: number;
  dur: number;
  move: Move;
  resolve: () => void;
  commit: boolean;
}

interface Drag {
  id: number;
  x: number;
  y: number;
  lastX: number;
  lastY: number;
  lastT: number;
  mode: 'pending' | 'turn' | 'spin';
  slot: number;
  axis?: number;
  layer?: number;
  dirSign?: number;
  screenDir?: THREE.Vector2;
  pivot?: THREE.Object3D;
  angle?: number;
}

export class CubeView {
  readonly canvas: HTMLCanvasElement;
  cube: Cube;
  opts: Required<Omit<ViewOptions, 'greyed' | 'colorMap' | 'tilt'>> & Pick<ViewOptions, 'greyed' | 'colorMap' | 'tilt'>;
  onUserMove: ((m: Move) => void) | null = null;
  onTurn: ((m: Move) => void) | null = null;
  onSettled: (() => void) | null = null;

  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  private root = new THREE.Group(); // spins with the user's drag
  private cubeGroup = new THREE.Group(); // scaled to unit size
  private cubies: { group: THREE.Group; home: THREE.Vector3; coord: [number, number, number] }[] = [];
  private stickerMeshes: THREE.Mesh[] = [];
  private stickerSlot = new Map<THREE.Object3D, number>();
  private materials: THREE.Material[] = [];
  private greyMat!: THREE.Material;
  private bodyMat!: THREE.Material;
  private geos: THREE.BufferGeometry[] = [];
  private shadow!: THREE.Mesh;
  private queue: { move: Move; dur: number; resolve: () => void }[] = [];
  private anim: Anim | null = null;
  private drag: Drag | null = null;
  private spinVel = new THREE.Vector2();
  private raf = 0;
  private dirty = true;
  private ro: ResizeObserver;
  private raycaster = new THREE.Raycaster();
  private disposed = false;
  private idleNext = 0;
  private visible = true;
  private io: IntersectionObserver | null = null;
  private lastFrame = performance.now();

  constructor(canvas: HTMLCanvasElement, options: ViewOptions, cube?: Cube) {
    this.canvas = canvas;
    this.opts = {
      finish: 'gloss', lite: false, letters: false, turnable: true, spinnable: true, idle: false, lessMotion: false,
      greyed: null, colorMap: undefined, tilt: undefined, ...options,
    };
    this.cube = cube ?? new Cube(options.n);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.opts.lite ? 1.5 : 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.setClearColor(0x000000, 0);

    this.camera.position.set(0, 0, 7.4);
    this.camera.lookAt(0, 0, 0);
    this.scene.add(this.root);
    this.root.add(this.cubeGroup);
    const [tx, ty] = this.opts.tilt ?? [0.5, -0.66];
    this.root.rotation.set(tx, ty, 0, 'XYZ');

    this.setupLights();
    this.build();

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    if ('IntersectionObserver' in window) {
      this.io = new IntersectionObserver((e) => {
        this.visible = e[0]?.isIntersecting ?? true;
        if (this.visible) this.kick();
      });
      this.io.observe(canvas);
    }
    this.resize();
    this.bindPointer();
    this.kick();
  }

  // ---------- setup ----------

  private setupLights() {
    if (!this.opts.lite) {
      if (!sharedEnv || sharedEnv.renderer !== this.renderer) {
        const pm = new THREE.PMREMGenerator(this.renderer);
        const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
        pm.dispose();
        sharedEnv = { renderer: this.renderer, tex };
      }
      this.scene.environment = sharedEnv.tex;
      this.scene.environmentIntensity = 0.85;
    }
    const hemi = new THREE.HemisphereLight(0xfff6ec, 0x2a2622, this.opts.lite ? 1.6 : 0.55);
    this.scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff3e6, this.opts.lite ? 1.7 : 1.4);
    key.position.set(-3, 5, 6);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0xffe2cc, 0.5);
    rim.position.set(4, 2, -4);
    this.scene.add(rim);

    // soft contact shadow under the cube
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d')!;
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(0,0,0,0.55)');
    g.addColorStop(0.5, 'rgba(0,0,0,0.22)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    const geo = new THREE.PlaneGeometry(4.2, 4.2);
    this.geos.push(geo);
    this.shadow = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = -1.95;
    this.shadow.scale.set(1, 0.55, 1);
    this.scene.add(this.shadow);
  }

  private makeMaterials() {
    for (const m of this.materials) m.dispose();
    this.greyMat?.dispose();
    this.bodyMat?.dispose();
    const { finish, lite, letters, colors } = this.opts;
    const sticker = (hex: string, letter?: string): THREE.Material => {
      const map = letter ? letterTexture(letter, hex === GREY) : null;
      if (lite) return new THREE.MeshLambertMaterial({ color: hex, map });
      const base: THREE.MeshPhysicalMaterialParameters = { color: hex, map };
      if (finish === 'gloss') Object.assign(base, { roughness: 0.32, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08 });
      if (finish === 'matte') Object.assign(base, { roughness: 0.82, metalness: 0, clearcoat: 0 });
      if (finish === 'metal') Object.assign(base, { roughness: 0.28, metalness: 0.75, clearcoat: 0.6, clearcoatRoughness: 0.15 });
      if (finish === 'glass') Object.assign(base, { roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0.86 });
      return new THREE.MeshPhysicalMaterial(base);
    };
    this.materials = colors.map((hex, i) => sticker(hex, letters ? LETTERS[i] : undefined));
    this.greyMat = sticker(GREY);
    if (lite) this.bodyMat = new THREE.MeshLambertMaterial({ color: 0x151412 });
    else if (finish === 'glass') this.bodyMat = new THREE.MeshPhysicalMaterial({ color: 0x9aa3ad, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.22, clearcoat: 1, depthWrite: false });
    else if (finish === 'metal') this.bodyMat = new THREE.MeshPhysicalMaterial({ color: 0x3a3936, roughness: 0.3, metalness: 0.9 });
    else this.bodyMat = new THREE.MeshPhysicalMaterial({ color: 0x141311, roughness: finish === 'matte' ? 0.8 : 0.45, metalness: 0, clearcoat: finish === 'gloss' ? 0.4 : 0 });
  }

  private build() {
    for (const c of this.cubies) this.cubeGroup.remove(c.group);
    for (const g of this.geos.splice(1)) g.dispose();
    this.cubies = [];
    this.stickerMeshes = [];
    this.stickerSlot.clear();
    const n = this.cube.n;
    this.makeMaterials();
    this.cubeGroup.scale.setScalar(1 / n);

    const body = new RoundedBoxGeometry(1.96, 1.96, 1.96, this.opts.lite ? 2 : 3, 0.2);
    const st = roundedRect(1.74, n > 5 ? 0.3 : 0.26);
    this.geos.push(body, st);

    const byCubie = new Map<string, THREE.Group>();
    const L = layout(n);
    for (const s of L.stickers) {
      const k = s.cubie.join(',');
      let g = byCubie.get(k);
      if (!g) {
        g = new THREE.Group();
        g.position.set(...s.cubie);
        const b = new THREE.Mesh(body, this.bodyMat);
        g.add(b);
        byCubie.set(k, g);
        this.cubeGroup.add(g);
        this.cubies.push({ group: g, home: new THREE.Vector3(...s.cubie), coord: s.cubie as [number, number, number] });
      }
      const m = new THREE.Mesh(st, this.materials[0]);
      const nrm = new THREE.Vector3(...s.normal);
      m.position.copy(nrm).multiplyScalar(0.995);
      m.lookAt(nrm.clone().multiplyScalar(2));
      g.add(m);
      this.stickerMeshes[s.index] = m;
      this.stickerSlot.set(m, s.index);
    }
    this.recolor();
  }

  // ---------- public API ----------

  setOptions(o: Partial<ViewOptions>) {
    const rebuild = (o.n !== undefined && o.n !== this.cube.n) || (o.lite !== undefined && o.lite !== this.opts.lite);
    const rematerial = o.finish !== undefined || o.letters !== undefined || o.colors !== undefined;
    Object.assign(this.opts, o);
    if (o.n !== undefined && o.n !== this.cube.n) { this.stop(); this.cube = new Cube(o.n); }
    if (rebuild) this.build();
    else if (rematerial) {
      this.makeMaterials();
      for (const c of this.cubies) (c.group.children[0] as THREE.Mesh).material = this.bodyMat;
      this.recolor();
    } else this.recolor();
    this.kick();
  }

  setCube(c: Cube) {
    this.stop();
    if (c.n !== this.cube.n) { this.cube = c; this.build(); } else { this.cube = c; this.recolor(); }
    this.kick();
  }

  recolor() {
    const map = this.opts.colorMap;
    const grey = this.opts.greyed;
    for (let i = 0; i < this.stickerMeshes.length; i++) {
      const m = this.stickerMeshes[i];
      if (!m) continue;
      const col = this.cube.colors[i];
      m.material = grey && grey.has(this.cube.ids[i]) ? this.greyMat : this.materials[map ? map[col] : col];
    }
    this.dirty = true;
  }

  get busy() { return !!this.anim || this.queue.length > 0 || (!!this.drag && this.drag.mode === 'turn'); }

  /** Queue moves; resolves when they have all played. */
  play(moves: string | Move[] | Move, msPerTurn = 260): Promise<void> {
    const list = typeof moves === 'string' ? parseAlg(moves) : Array.isArray(moves) ? moves : [moves];
    const dur = this.opts.lessMotion ? 0 : msPerTurn;
    const ps = list.map((move) => new Promise<void>((resolve) => this.queue.push({ move, dur, resolve })));
    this.kick();
    return Promise.all(ps).then(() => undefined);
  }

  /** Finish what is turning now and drop the rest of the queue. */
  stop() {
    for (const q of this.queue) q.resolve();
    this.queue = [];
    if (this.anim) this.finishAnim(this.anim);
    if (this.drag?.pivot) this.dropPivot(this.drag.pivot);
    if (this.drag) this.drag = null;
  }

  /** Turn the cube in the hand so a held rotation alg leaves the picture unchanged. */
  reorient(rotation: string) {
    if (!rotation) return;
    this.stop();
    // the model's slots turn by R = Rk...R1; holding the picture still needs G' = G * R^-1
    const R = new THREE.Quaternion();
    for (const m of parseAlg(rotation)) {
      const raw = toRaw(this.cube.n, m);
      const axis = new THREE.Vector3(raw.axis === 0 ? 1 : 0, raw.axis === 1 ? 1 : 0, raw.axis === 2 ? 1 : 0);
      R.premultiply(new THREE.Quaternion().setFromAxisAngle(axis, (raw.quarters * Math.PI) / 2));
    }
    this.cube.apply(rotation);
    this.root.quaternion.multiply(R.invert());
    this.recolor();
    this.kick();
  }

  /** Ease the cube back to the standard view. */
  resetView() {
    const [tx, ty] = this.opts.tilt ?? [0.5, -0.66];
    const target = new THREE.Quaternion().setFromEuler(new THREE.Euler(tx, ty, 0, 'XYZ'));
    const from = this.root.quaternion.clone();
    const start = performance.now();
    const dur = this.opts.lessMotion ? 1 : 600;
    const step = () => {
      const t = Math.min(1, (performance.now() - start) / dur);
      this.root.quaternion.slerpQuaternions(from, target, 1 - Math.pow(1 - t, 3));
      this.dirty = true;
      this.kick();
      if (t < 1 && !this.disposed) requestAnimationFrame(step);
    };
    this.spinVel.set(0, 0);
    step();
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.io?.disconnect();
    this.unbind();
    for (const g of this.geos) g.dispose();
    for (const m of this.materials) m.dispose();
    this.greyMat.dispose();
    this.bodyMat.dispose();
    this.renderer.dispose();
  }

  // ---------- frame loop ----------

  private kick() {
    if (this.disposed || this.raf) return;
    this.lastFrame = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  private frame = (now: number) => {
    this.raf = 0;
    if (this.disposed) return;
    const dt = Math.min(64, now - this.lastFrame);
    this.lastFrame = now;
    let active = false;

    if (!this.anim && this.queue.length && (!this.drag || this.drag.mode !== 'turn')) this.startNext(now);
    if (this.anim) {
      const a = this.anim;
      const t = a.dur <= 0 ? 1 : Math.min(1, (now - a.start) / a.dur);
      const e = this.opts.lessMotion ? t : settle(t);
      this.setPivotAngle(a.pivot, a.raw.axis, a.from + (a.to - a.from) * e);
      if (t >= 1) this.finishAnim(a);
      active = true;
    }

    if (!this.drag && (Math.abs(this.spinVel.x) > 0.00005 || Math.abs(this.spinVel.y) > 0.00005)) {
      this.spinBy(this.spinVel.x * dt, this.spinVel.y * dt);
      const k = Math.pow(0.94, dt / 16);
      this.spinVel.multiplyScalar(k);
      active = true;
    }

    if (this.opts.idle && !this.drag && !this.opts.lessMotion) {
      this.spinBy(dt * 0.00012, 0, true);
      if (!this.anim && !this.queue.length && now > this.idleNext) {
        if (this.idleNext) {
          const n = this.cube.n;
          const axis = Math.floor(Math.random() * 3);
          const layers: number[] = [];
          for (let c = -(n - 1); c <= n - 1; c += 2) layers.push(c);
          const layer = layers[Math.floor(Math.random() * layers.length)];
          const q = Math.random() < 0.5 ? 1 : 3;
          void this.play(fromRaw(n, axis, layer, q), 520);
        }
        this.idleNext = now + 2200 + Math.random() * 1400;
      }
      active = true;
    }

    if (this.dirty || active) {
      if (this.visible) this.renderer.render(this.scene, this.camera);
      this.dirty = false;
    }
    if ((active || this.drag) && this.visible) this.kick();
  };

  private resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // keep the whole cube in view whatever the shape of the box
    const fit = 2.35;
    const vfov = (this.camera.fov * Math.PI) / 180;
    const distV = fit / Math.tan(vfov / 2);
    const distH = fit / (Math.tan(vfov / 2) * this.camera.aspect);
    this.camera.position.z = Math.max(distV, distH);
    this.camera.updateProjectionMatrix();
    this.dirty = true;
    this.kick();
  }

  // ---------- turning ----------

  private layerCubies(axis: number, layers: number[]) {
    const set = new Set(layers);
    return this.cubies.filter((c) => set.has(c.coord[axis]));
  }

  private makePivot(axis: number, layers: number[]) {
    const pivot = new THREE.Object3D();
    this.cubeGroup.add(pivot);
    for (const c of this.layerCubies(axis, layers)) pivot.attach(c.group);
    return pivot;
  }

  private setPivotAngle(p: THREE.Object3D, axis: number, angle: number) {
    p.rotation.set(axis === 0 ? angle : 0, axis === 1 ? angle : 0, axis === 2 ? angle : 0);
    this.dirty = true;
  }

  private dropPivot(p: THREE.Object3D) {
    for (const g of [...p.children]) this.cubeGroup.attach(g);
    this.cubeGroup.remove(p);
    for (const c of this.cubies) { c.group.position.copy(c.home); c.group.quaternion.identity(); }
    this.dirty = true;
  }

  private startNext(now: number) {
    const q = this.queue.shift()!;
    const raw = toRaw(this.cube.n, q.move);
    const pivot = this.makePivot(raw.axis, raw.layers);
    const quarters = raw.quarters === 3 ? -1 : raw.quarters;
    this.anim = { raw, pivot, from: 0, to: (quarters * Math.PI) / 2, start: now, dur: q.dur * (Math.abs(quarters) === 2 ? 1.35 : 1), move: q.move, resolve: q.resolve, commit: true };
    this.onTurn?.(q.move);
  }

  private finishAnim(a: Anim) {
    this.anim = null;
    this.dropPivot(a.pivot);
    if (a.commit) this.cube.applyRaw(a.raw);
    this.recolor();
    a.resolve();
    if (!this.queue.length) this.onSettled?.();
  }

  // ---------- pointer ----------

  private bound: [string, (e: PointerEvent) => void][] = [];

  private bindPointer() {
    const down = (e: PointerEvent) => this.pointerDown(e);
    const move = (e: PointerEvent) => this.pointerMove(e);
    const up = (e: PointerEvent) => this.pointerUp(e);
    this.canvas.addEventListener('pointerdown', down);
    this.canvas.addEventListener('pointermove', move);
    this.canvas.addEventListener('pointerup', up);
    this.canvas.addEventListener('pointercancel', up);
    this.bound = [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up]];
  }

  private unbind() {
    for (const [ev, fn] of this.bound) this.canvas.removeEventListener(ev, fn as EventListener);
  }

  private ndc(e: PointerEvent) {
    const r = this.canvas.getBoundingClientRect();
    return new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  }

  private toScreen(v: THREE.Vector3) {
    const p = v.clone().project(this.camera);
    const r = this.canvas.getBoundingClientRect();
    return new THREE.Vector2((p.x + 1) / 2 * r.width, (1 - p.y) / 2 * r.height);
  }

  private pointerDown(e: PointerEvent) {
    if (!this.opts.turnable && !this.opts.spinnable) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (this.drag) return;
    this.raycaster.setFromCamera(this.ndc(e), this.camera);
    const hits = this.raycaster.intersectObjects(this.cubeGroup.children, true);
    let slot = -1;
    for (const h of hits) {
      const s = this.stickerSlot.get(h.object);
      if (s !== undefined) { slot = s; break; }
      // a hit on the body's rounded edge still counts: use that cubie's sticker facing the same way
      const g = h.object.parent;
      if (g && h.face) {
        const L = layout(this.cube.n);
        let bestDot = 0.3;
        for (const ch of g.children) {
          const s2 = this.stickerSlot.get(ch);
          if (s2 === undefined) continue;
          const nr = L.stickers[s2].normal;
          const dt = nr[0] * h.face.normal.x + nr[1] * h.face.normal.y + nr[2] * h.face.normal.z;
          if (dt > bestDot) { bestDot = dt; slot = s2; }
        }
        if (slot >= 0) break;
      }
    }
    if (slot >= 0 && !this.opts.turnable) slot = -1;
    if (slot < 0 && !this.opts.spinnable) return;
    this.canvas.setPointerCapture(e.pointerId);
    this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, lastY: e.clientY, lastT: performance.now(), mode: slot >= 0 ? 'pending' : 'spin', slot };
    this.spinVel.set(0, 0);
    this.kick();
  }

  private pointerMove(e: PointerEvent) {
    const d = this.drag;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    const now = performance.now();
    if (d.mode === 'pending') {
      if (Math.hypot(dx, dy) < 8) return;
      if (this.anim || this.queue.length) { d.mode = 'spin'; }
      else this.beginTurn(d, dx, dy);
    }
    if (d.mode === 'spin') {
      const mx = e.clientX - d.lastX, my = e.clientY - d.lastY;
      const k = 0.0085;
      this.spinBy(mx * k, my * k);
      const dt = Math.max(1, now - d.lastT);
      this.spinVel.set((mx * k) / dt, (my * k) / dt);
    } else if (d.mode === 'turn' && d.pivot && d.screenDir) {
      const along = dx * d.screenDir.x + dy * d.screenDir.y;
      d.angle = (along / this.pxPerRadian()) * (d.dirSign ?? 1);
      this.setPivotAngle(d.pivot, d.axis!, d.angle);
      const dt = Math.max(1, now - d.lastT);
      this.spinVel.set(((e.clientX - d.lastX) * d.screenDir.x + (e.clientY - d.lastY) * d.screenDir.y) / dt, 0);
    }
    d.lastX = e.clientX; d.lastY = e.clientY; d.lastT = now;
    this.kick();
  }

  private pxPerRadian() {
    return Math.max(70, this.canvas.clientWidth * 0.22);
  }

  private beginTurn(d: Drag, dx: number, dy: number) {
    const L = layout(this.cube.n);
    const s = L.stickers[d.slot];
    const n = new THREE.Vector3(...s.normal);
    const p = new THREE.Vector3(...s.pos);
    // two tangent axes of the face
    const axes = [0, 1, 2].filter((i) => s.normal[i] === 0);
    const drag = new THREE.Vector2(dx, dy).normalize();
    const p0 = this.toScreen(this.cubeGroup.localToWorld(p.clone()));
    let best = { score: -1, axisIdx: 0, sign: 1, dir: new THREE.Vector2() };
    for (const ai of axes) {
      const u = new THREE.Vector3(ai === 0 ? 1 : 0, ai === 1 ? 1 : 0, ai === 2 ? 1 : 0);
      const p1 = this.toScreen(this.cubeGroup.localToWorld(p.clone().add(u.clone().multiplyScalar(1.5))));
      const sd = p1.sub(p0);
      if (sd.length() < 1e-3) continue;
      sd.normalize();
      const dot = sd.dot(drag);
      if (Math.abs(dot) > best.score) best = { score: Math.abs(dot), axisIdx: ai, sign: Math.sign(dot) || 1, dir: sd };
    }
    // the finger moves along u (signed); the rotation axis is n x u
    const u = new THREE.Vector3(best.axisIdx === 0 ? 1 : 0, best.axisIdx === 1 ? 1 : 0, best.axisIdx === 2 ? 1 : 0).multiplyScalar(best.sign);
    const a = new THREE.Vector3().crossVectors(n, u);
    const axis = Math.abs(a.x) > 0.5 ? 0 : Math.abs(a.y) > 0.5 ? 1 : 2;
    const axisSign = a.getComponent(axis) > 0 ? 1 : -1;
    d.mode = 'turn';
    d.axis = axis;
    d.layer = s.cubie[axis];
    // screen direction of positive finger travel, and how it maps to + rotation about +axis
    d.screenDir = best.dir.clone().multiplyScalar(best.sign);
    d.dirSign = axisSign;
    d.angle = 0;
    d.pivot = this.makePivot(axis, [d.layer]);
  }

  private pointerUp(e: PointerEvent) {
    const d = this.drag;
    if (!d || d.id !== e.pointerId) return;
    try { this.canvas.releasePointerCapture(e.pointerId); } catch { /* already released */ }
    this.drag = null;
    if (d.mode === 'turn' && d.pivot) {
      // momentum: a quick flick counts as a quarter turn even if short
      const flick = (this.spinVel.x * (d.dirSign ?? 1)) / this.pxPerRadian() * 1000; // rad/s
      this.spinVel.set(0, 0);
      let target = (d.angle ?? 0) + Math.max(-1.2, Math.min(1.2, flick * 0.12));
      let quarters = Math.round(target / (Math.PI / 2));
      if (quarters === 0 && Math.abs(flick) > 4) quarters = Math.sign(flick);
      quarters = Math.max(-2, Math.min(2, quarters));
      target = (quarters * Math.PI) / 2;
      const raw: RawMove = { axis: d.axis!, layers: [d.layer!], quarters: ((quarters % 4) + 4) % 4 };
      const move = fromRaw(this.cube.n, d.axis!, d.layer!, raw.quarters);
      const remaining = Math.abs(target - (d.angle ?? 0));
      this.anim = {
        raw, pivot: d.pivot, from: d.angle ?? 0, to: target, start: performance.now(),
        dur: this.opts.lessMotion ? 0 : 90 + remaining * 120, move, commit: quarters !== 0,
        resolve: () => { if (quarters !== 0) this.onUserMove?.(move); },
      };
      if (quarters !== 0) this.onTurn?.(move);
    }
    this.kick();
  }

  private spinBy(dx: number, dy: number, worldYOnly = false) {
    const qy = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dx);
    this.root.quaternion.premultiply(qy);
    if (!worldYOnly && dy) {
      const qx = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), dy);
      this.root.quaternion.premultiply(qx);
    }
    this.dirty = true;
  }
}

export function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}
