// Everyone Nana calls for help, on one long rope ahead of her: Grandpa, bingo night, a rented bull and
// Great Grandma. They all run backwards and heave together. Each is a few solid pieces, so a crowd is cheap.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { NANA_AHEAD } from './rules';
import { tinted } from './people';
import type { Textures } from './textures';

export interface CrewPose {
  clock: number;
  /** Where Nana is across the ballroom, and how far she has carried the rug ahead. */
  nanaX: number; carried: number;
  side: number; wind: number; heave: number; speed: number;
  mode: 'ride' | 'fallen' | 'won';
  after: number;
  /** How many acts have begun, counting from 0. */
  act: number;
  /** How high someone at this place down the hall is jumping, over a fallen candle. */
  hop(z: number): number;
}

/** What shakes the floor: the giant lands, takes a step, or goes over backwards. */
export type Stomp = 'land' | 'step' | 'topple';

export interface Crew {
  group: THREE.Group;
  pose(dt: number, p: CrewPose): void;
  clear(): void;
}

interface Look {
  /** The act they arrive in, how far ahead of the rider they run, and how big they are. */
  act: number; ahead: number; size: number;
  top: number; skirt: number; skin: number; hair: number; shoe: number;
  style: 'bun' | 'bald' | 'curls' | 'cap';
  trousers: boolean;
}

interface Member {
  look: Look; group: THREE.Group; body: THREE.Group; mouth: THREE.Mesh | null; legs: THREE.Object3D[]; arms: THREE.Object3D | null;
  rope: THREE.Mesh; here: number; x: number; from: number; lastStep: number; down: boolean; hold: number; reach: number;
}

const BULL_ACT = 3;
const GIANT_ACT = 4;
const GIANT = 4.2;
/** Where the giant runs, ahead of the rider: the signs swing up out of her way. */
export const GIANT_AHEAD = 21;

const LOOKS: readonly Look[] = [
  { act: 1, ahead: 5.6, size: 1.12, top: 0x4f7a4a, skirt: 0x6b4a2c, skin: 0xeab38c, hair: 0xf1efe8, shoe: 0x5c3420, style: 'bald', trousers: true },
  { act: 2, ahead: 7.2, size: 0.95, top: 0xf0b64c, skirt: 0x3f6fb0, skin: 0x9b6440, hair: 0xd9d5e0, shoe: 0xf7e6ff, style: 'curls', trousers: false },
  { act: 2, ahead: 8.5, size: 1.05, top: 0xd8475f, skirt: 0x3a3348, skin: 0xf2c9a4, hair: 0x8f8aa0, shoe: 0x2b2438, style: 'cap', trousers: true },
  { act: 2, ahead: 9.8, size: 0.9, top: 0x9a6fd0, skirt: 0xf3dfb4, skin: 0xf5d7bd, hair: 0xa8c7ff, shoe: 0xff7fb2, style: 'curls', trousers: false },
  { act: 2, ahead: 11.1, size: 1.08, top: 0x2fa39a, skirt: 0x7a2a4c, skin: 0x6e452c, hair: 0xf4f2f7, shoe: 0xffd35c, style: 'bun', trousers: false },
  { act: 2, ahead: 12.4, size: 0.98, top: 0xf08a4c, skirt: 0x34506e, skin: 0xd9a074, hair: 0xe6e3ec, shoe: 0x3a2238, style: 'bald', trousers: true },
];

const HIPS = 0.62;
const lathe = (points: ReadonlyArray<readonly [number, number]>, around: number): THREE.BufferGeometry => new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), around);

function person(look: Look, fine: boolean): THREE.BufferGeometry {
  const around = fine ? 28 : 14;
  const DARK = 0x2b1d2c;
  const parts: THREE.BufferGeometry[] = [
    tinted(lathe(look.trousers ? [[0.02, -0.22], [0.36, -0.2], [0.41, 0], [0.38, 0.22]] : [[0.54, -0.32], [0.48, -0.1], [0.4, 0.2], [0.36, 0.38]], around), look.skirt),
    tinted(lathe([[0.43, 0.06], [0.41, 0.3], [0.34, 0.52], [0.14, 0.66], [0, 0.67]], around), look.top),
    tinted(new THREE.SphereGeometry(0.3, around, fine ? 20 : 10).translate(0, 0.92, 0), look.skin),
    tinted(new THREE.SphereGeometry(0.08, 10, 8).translate(0, 0.89, 0.31), look.skin),
  ];
  for (const s of [-1, 1]) {
    parts.push(
      tinted(new THREE.SphereGeometry(0.095, 12, 8).scale(1, 1, 0.5).translate(s * 0.12, 0.97, 0.265), 0xffffff),
      tinted(new THREE.SphereGeometry(0.038, 8, 6).translate(s * 0.115, 0.96, 0.32), DARK),
      tinted(new THREE.TorusGeometry(0.115, 0.02, 6, 16).translate(s * 0.125, 0.97, 0.31), DARK),
      tinted(new THREE.BoxGeometry(0.17, 0.05, 0.04).rotateZ(s * 0.5).translate(s * 0.12, 1.12, 0.31), look.style === 'bald' ? look.hair : DARK),
    );
  }
  if (look.style === 'bald') {
    // A moustache like a broom, and what is left of his hair.
    for (const s of [-1, 1]) parts.push(tinted(new THREE.CapsuleGeometry(0.055, 0.14, 3, 8).rotateZ(Math.PI / 2 + s * 0.4).translate(s * 0.1, 0.82, 0.31), look.hair), tinted(new THREE.SphereGeometry(0.12, 10, 8).translate(s * 0.27, 0.95, -0.04), look.hair));
  } else {
    parts.push(tinted(new THREE.SphereGeometry(0.325, around, 10, 0, Math.PI * 2, 0, Math.PI * 0.48).rotateX(-0.45).translate(0, 0.92, 0), look.hair));
    if (look.style === 'bun') parts.push(tinted(new THREE.SphereGeometry(0.17, 12, 10).translate(0, 1.28, -0.08), look.hair));
    if (look.style === 'curls') for (let i = 0; i < 7; i += 1) parts.push(tinted(new THREE.SphereGeometry(0.12, 8, 6).translate(Math.cos((i / 6) * Math.PI) * 0.27, 0.98 + Math.sin((i / 6) * Math.PI) * 0.25, 0.02), look.hair));
    if (look.style === 'cap') parts.push(tinted(new THREE.CylinderGeometry(0.27, 0.33, 0.12, 14).translate(0, 1.2, 0), look.top), tinted(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 12).translate(0, 1.16, 0.26), look.top));
  }
  if (fine) {
    for (const x of [-0.2, 0, 0.2]) parts.push(tinted(new THREE.CylinderGeometry(0.065, 0.065, 0.17, 12).rotateZ(Math.PI / 2).translate(x, 1.19 - Math.abs(x) * 0.35, 0.19), 0xff7fb2));
    for (let i = 0; i < 11; i += 1) { const a = (i / 10) * Math.PI; parts.push(tinted(new THREE.SphereGeometry(0.045, 8, 6).translate(Math.cos(a) * 0.24, 0.64 - Math.sin(a) * 0.12, 0.12 + Math.sin(a) * 0.2), 0xfff4d6)); }
  }
  return mergeGeometries(parts);
}

function bullShape(): THREE.BufferGeometry {
  const HIDE = 0x6b3419;
  const parts = [
    tinted(new THREE.SphereGeometry(0.62, 18, 12).scale(1, 0.95, 1.5).translate(0, 0.35, -0.35), HIDE),
    tinted(new THREE.SphereGeometry(0.52, 14, 10).translate(0, 0.72, 0.2), 0x54270f),
    tinted(new THREE.SphereGeometry(0.4, 14, 10).scale(1, 1, 1.15).translate(0, 0.55, 0.85), HIDE),
    tinted(new THREE.SphereGeometry(0.27, 12, 9).scale(1.15, 0.8, 0.9).translate(0, 0.36, 1.2), 0xe8b79a),
    tinted(new THREE.TorusGeometry(0.12, 0.03, 6, 16).translate(0, 0.25, 1.42), 0xffc23a),
    tinted(new THREE.BoxGeometry(1.3, 0.06, 0.9).translate(0, 0.95, -0.45), 0xc2202a),
    tinted(new THREE.SphereGeometry(0.22, 10, 8).translate(0, 0.98, 0.8), 0x3b1c0c),
  ];
  for (const s of [-1, 1]) {
    const horn = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(s * 0.25, 0.85, 0.85), new THREE.Vector3(s * 0.95, 0.85, 0.9), new THREE.Vector3(s * 1.0, 1.4, 1.0)), 10, 0.085, 7);
    parts.push(
      tinted(horn, 0xfff4d6), tinted(new THREE.ConeGeometry(0.085, 0.24, 7).translate(s * 1.0, 1.5, 1.01), 0xfff4d6),
      tinted(new THREE.SphereGeometry(0.1, 10, 8).translate(s * 0.17, 0.68, 1.2), 0xffffff), tinted(new THREE.SphereGeometry(0.05, 8, 6).translate(s * 0.16, 0.67, 1.29), 0x1a0d08),
      tinted(new THREE.BoxGeometry(0.24, 0.06, 0.05).rotateZ(s * 0.5).translate(s * 0.18, 0.82, 1.24), 0x1a0d08),
      tinted(new THREE.SphereGeometry(0.05, 6, 5).translate(s * 0.11, 0.4, 1.43), 0x54270f),
      tinted(new THREE.SphereGeometry(0.14, 8, 6).scale(1.6, 0.6, 0.7).translate(s * 0.45, 0.66, 0.75), HIDE),
    );
  }
  return mergeGeometries(parts);
}

/** A leg with its foot, hung from the hip. */
function leg(length: number, radius: number, skin: number, shoe: number): THREE.BufferGeometry {
  return mergeGeometries([
    tinted(new THREE.CylinderGeometry(radius, radius * 0.8, length, 9).translate(0, -length / 2, 0), skin),
    tinted(new THREE.SphereGeometry(radius * 1.6, 10, 7).scale(0.9, 0.65, 1.5).translate(0, -length + 0.02, radius * 0.7), shoe),
  ]);
}

export function buildCrew(tex: Textures, stomp: (kind: Stomp, x: number, z: number) => void): Crew {
  const group = new THREE.Group();
  const cloth = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, bumpMap: tex.weave, bumpScale: 0.5 });
  const mouthful = new THREE.MeshStandardMaterial({ color: 0x3a0f1c, roughness: 0.6, bumpMap: tex.paper, bumpScale: 0.1 });
  const hemp = new THREE.MeshStandardMaterial({ color: 0xd9b36a, roughness: 1, bumpMap: tex.weave, bumpScale: 1.2 });
  const mouthShape = new THREE.SphereGeometry(0.09, 10, 8).scale(1.1, 0.7, 0.4);
  const ropeShape = new THREE.CylinderGeometry(0.05, 0.05, 1, 7).translate(0, 0.5, 0);
  const mesh = (geometry: THREE.BufferGeometry, material: THREE.Material = cloth): THREE.Mesh => { const m = new THREE.Mesh(geometry, material); m.castShadow = true; m.frustumCulled = false; return m; };

  const giant: Look = { act: GIANT_ACT, ahead: GIANT_AHEAD, size: GIANT, top: 0xe7658c, skirt: 0x7a4fb0, skin: 0xf3c3a2, hair: 0xf1eff6, shoe: 0xff7fb2, style: 'bun', trousers: false };
  const add = (look: Look, shape: THREE.BufferGeometry, hips: number, mouthed: boolean, hold: number, reach: number): Member => {
    const holder = new THREE.Group();
    const body = new THREE.Group();
    body.position.y = hips;
    body.add(mesh(shape));
    let mouth: THREE.Mesh | null = null;
    let arms: THREE.Mesh | null = null;
    const legs: THREE.Object3D[] = [];
    if (mouthed) {
      mouth = mesh(mouthShape, mouthful);
      mouth.position.set(0, 0.76, 0.275);
      arms = mesh(mergeGeometries([-1, 1].flatMap((s) => [
        tinted(new THREE.CylinderGeometry(0.075, 0.1, 0.72, 9).rotateX(Math.PI / 2).rotateY(-s * 0.35).translate(s * 0.2, 0, 0.36), look.top),
        tinted(new THREE.SphereGeometry(0.1, 10, 8).translate(s * 0.08, 0, 0.74), look.skin),
      ])));
      arms.position.set(0, 0.42, 0.08);
      body.add(mouth, arms);
      for (const s of [-1, 1]) { const l = mesh(leg(0.55, 0.095, look.trousers ? look.skirt : look.skin, look.shoe)); l.position.set(s * 0.17, HIPS - 0.02, 0); legs.push(l); }
    } else {
      for (const z of [-0.95, 0.35]) for (const s of [-1, 1]) { const l = mesh(leg(0.85, 0.13, look.skirt, look.shoe)); l.position.set(s * 0.34, 0.88, z); legs.push(l); }
    }
    holder.add(body, ...legs);
    holder.scale.setScalar(look.size);
    holder.visible = false;
    const rope = mesh(ropeShape, hemp);
    rope.visible = false;
    group.add(holder, rope);
    return { look, group: holder, body, mouth, legs, arms, rope, here: 0, x: 0, from: 0, lastStep: 0, down: false, hold, reach };
  };

  const line: Member[] = LOOKS.map((look) => add(look, person(look, false), HIPS, true, 0.98, 0.8));
  line.push(add({ act: BULL_ACT, ahead: 15.2, size: 1.25, top: 0, skirt: 0x54270f, skin: 0, hair: 0, shoe: 0x1a0d08, style: 'bald', trousers: false }, bullShape(), 0.75, false, 1.02, 1.4));
  line.push(add(giant, person(giant, true), HIPS, true, 0.98, 0.8));
  line.forEach((m, i) => { m.from = i % 2 === 0 ? -1 : 1; });

  const up = new THREE.Vector3(0, 1, 0);
  const near = new THREE.Vector3();
  const far = new THREE.Vector3();
  const span = new THREE.Vector3();

  return {
    group,
    clear() { for (const m of line) { m.here = 0; m.down = false; m.group.visible = false; m.rope.visible = false; } },
    pose(dt, p) {
      const wind = p.wind * p.wind * (3 - 2 * p.wind);
      const heave = Math.min(1.2, p.heave);
      let lead = p.nanaX;
      near.set(p.nanaX, 0.95, -NANA_AHEAD - p.carried - 0.25);
      line.forEach((m, i) => {
        if (p.act < m.look.act) return;
        const big = m.look.act === GIANT_ACT;
        const fresh = m.here === 0;
        m.here = Math.min(1, m.here + dt / (big ? 0.6 : 0.5 + (i % 5) * 0.09));
        // The line snakes: each follows the one behind, and swings wider than they do.
        const want = lead + (p.mode === 'ride' ? p.side * wind * 0.28 : 0);
        if (fresh) m.x = want;
        m.x += (want - m.x) * Math.min(1, dt * 12);
        lead = m.x;
        const away = 1 - m.here;
        const z = -m.look.ahead - p.carried * (big ? 0.5 : 1) - heave * 0.35;
        const pace = big ? 0.42 : m.look.act === BULL_ACT ? 0.8 : 1;
        const stride = (p.clock * (11 + p.speed * 0.6) + i * 1.7) * pace;
        const over = p.mode === 'won' ? Math.min(1, Math.max(0, p.after - 0.12 - i * 0.09) / (big ? 0.6 : 0.32)) : 0;
        const running = Math.min(1, p.speed / 6) * (1 - over);
        const glee = p.mode === 'fallen' && p.after > 0.5 ? Math.abs(Math.sin(p.after * (big ? 5 : 8) + i)) * 0.45 : 0;
        // The small ones run in from the walls. The big one comes through the ceiling.
        const x = m.x + (big ? 0 : away * away * m.from * 8) + (big || i === 0 ? 0 : (i % 2 === 0 ? -0.5 : 0.5) * (m.look.act === BULL_ACT ? 0 : 1));
        const y = big ? away * (2 - away) * 12 : Math.sin(m.here * Math.PI) * 0.8;
        m.group.visible = true;
        m.group.position.set(x, y + (big ? 0 : p.hop(z)) + glee * m.look.size + Math.abs(Math.sin(stride)) * 0.08 * running * m.look.size, z);
        m.group.rotation.set(-over * over * 1.5, Math.sin(stride) * 0.06 * running, -p.side * (wind * 0.16 + heave * 0.2));
        m.body.rotation.set(-0.14 - wind * 0.2 - heave * 0.42, 0, p.wind > 0 ? Math.sin(p.clock * 30 + i) * 0.04 * wind : 0);
        if (m.mouth) m.mouth.scale.set(1, 0.5 + Math.max(wind, heave, glee * 2, over) * 1.9, 1);
        if (m.arms) m.arms.rotation.x = p.mode === 'fallen' ? -glee * 2.4 : 0.1 - wind * 0.1 + (m.body.rotation.x * -0.6) - over * 0.6;
        m.legs.forEach((l, k) => { l.rotation.x = Math.sin(stride + (k % 3 === 0 ? 0 : Math.PI)) * 0.75 * running - over * 0.7; });

        if (big) {
          if (m.here >= 1 && !m.down && p.mode !== 'won') { m.down = true; m.lastStep = Math.floor(stride / Math.PI); stomp('land', x, z); }
          const step = Math.floor(stride / Math.PI);
          if (m.down && p.mode === 'ride' && step !== m.lastStep) { m.lastStep = step; stomp('step', x, z); }
          if (p.mode === 'won' && over >= 1 && m.down) { m.down = false; stomp('topple', x, z - 4); }
        }

        far.set(x, m.group.position.y + m.hold * m.look.size, z + m.reach * m.look.size);
        span.subVectors(far, near);
        const long = span.length();
        m.rope.visible = over < 0.3 && p.mode !== 'fallen' && m.here > 0.75;
        m.rope.position.copy(near);
        m.rope.scale.set(1, long, 1);
        m.rope.quaternion.setFromUnitVectors(up, span.divideScalar(Math.max(0.01, long)));
        near.set(x, m.group.position.y + 0.95 * m.look.size, z - 0.25 * m.look.size);
      });
    },
  };
}
