// The ballroom. It is one stretch of room, 24 m long, repeated down the hall and slid toward the camera
// under the rug, so it never ends. Candles that fall are separate: they stand where ride.ts put them.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { tinted } from './people';
import type { FallingCandle } from './ride';
import { makeRng, type Textures } from './textures';

const PERIOD = 24;
const TILES = 5;
const FIRST = 24;
const WALL = 9.8;
const HEIGHT = 10;
const CANDLE_X = 7.9;
const FALLER_X = 6.4;
const FALLER_LENGTH = 6.6;

const GREEN_LIGHT = new THREE.Color(0.35, 1, 0.42);
const RED_LIGHT = new THREE.Color(1, 0.3, 0.2);

export interface Hall {
  group: THREE.Group;
  /** flash is a jolt of light, 0 to 1. giantZ is where somebody too tall for the signs is running, if anybody is. */
  update(dt: number, clock: number, distance: number, cheer: number, flash: number, giantZ: number | null): void;
  candles(clock: number, list: readonly FallingCandle[], distance: number, calm: boolean): void;
}

/** A candle with drips, foot at the origin. */
function waxShape(height: number, radius: number): THREE.BufferGeometry {
  const profile: THREE.Vector2[] = [new THREE.Vector2(0, 0), new THREE.Vector2(radius * 1.25, 0), new THREE.Vector2(radius * 1.12, 0.18)];
  for (let i = 1; i < 12; i += 1) profile.push(new THREE.Vector2(radius * (1 + Math.sin(i * 1.9) * 0.035), 0.18 + (height - 0.35) * (i / 12)));
  profile.push(new THREE.Vector2(radius * 1.05, height - 0.1), new THREE.Vector2(radius * 0.92, height), new THREE.Vector2(radius * 0.5, height - 0.12), new THREE.Vector2(0, height - 0.16));
  const body = new THREE.LatheGeometry(profile, 20);
  const uv = body.attributes.uv;
  const spot = body.attributes.position;
  for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * 2, spot.getY(i) / height);
  const parts: THREE.BufferGeometry[] = [body];
  const rand = makeRng(9);
  for (let i = 0; i < 9; i += 1) {
    const a = (i / 9) * Math.PI * 2 + rand() * 0.4;
    const long = 0.4 + rand() * 1.5;
    const drip = new THREE.CapsuleGeometry(0.075 + rand() * 0.05, long, 3, 7);
    drip.translate(Math.cos(a) * radius * 0.99, height - 0.1 - long / 2, Math.sin(a) * radius * 0.99);
    const u = drip.attributes.uv;
    const p = drip.attributes.position;
    for (let k = 0; k < u.count; k += 1) u.setXY(k, 0.5, p.getY(k) / height);
    parts.push(drip);
  }
  return mergeGeometries(parts);
}

function flameShape(): THREE.BufferGeometry {
  const profile = [[0, 0], [0.16, 0.12], [0.21, 0.3], [0.16, 0.58], [0.07, 0.88], [0, 1.12]].map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(new THREE.SplineCurve(profile).getPoints(14).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y)), 12);
}

/** A box with its texture laid at one size whatever its proportions. */
function block(w: number, h: number, d: number, x: number, y: number, z: number, turn = 0): THREE.BufferGeometry {
  return new THREE.BoxGeometry(w, h, d).rotateY(turn).translate(x, y, z);
}

export function buildHall(kit: Kit, tex: Textures): Hall {
  const group = new THREE.Group();
  const moving = new THREE.Group();
  group.add(moving);
  const tileMatrix = new THREE.Matrix4();
  const tile = (geometry: THREE.BufferGeometry, material: THREE.Material, shadow: 'cast' | 'receive' | 'none' = 'none'): THREE.InstancedMesh => {
    const mesh = new THREE.InstancedMesh(geometry, material, TILES);
    for (let i = 0; i < TILES; i += 1) mesh.setMatrixAt(i, tileMatrix.makeTranslation(0, 0, FIRST - i * PERIOD));
    mesh.frustumCulled = false;
    mesh.castShadow = shadow === 'cast';
    mesh.receiveShadow = shadow !== 'none';
    moving.add(mesh);
    return mesh;
  };

  const wood = new THREE.MeshStandardMaterial({ map: tex.parquet, bumpMap: tex.parquetBump, bumpScale: 0.7, roughness: 0.42 });
  const paper = new THREE.MeshStandardMaterial({ map: tex.wallpaper, bumpMap: tex.weave, bumpScale: 0.3, roughness: 0.8, side: THREE.DoubleSide });
  const panel = new THREE.MeshStandardMaterial({ color: 0x4d2a1c, bumpMap: tex.parquetBump, bumpScale: 0.4, roughness: 0.6 });
  const gilt = new THREE.MeshStandardMaterial({ color: 0xe0a744, metalness: 0.75, roughness: 0.32, bumpMap: tex.paper, bumpScale: 0.2 });
  const plaster = new THREE.MeshStandardMaterial({ color: 0x9c7f76, roughness: 0.85, bumpMap: tex.paper, bumpScale: 0.4 });
  const ceiling = new THREE.MeshStandardMaterial({ color: 0x3a1c34, roughness: 0.95, bumpMap: tex.paper, bumpScale: 0.4 });
  const curtain = new THREE.MeshStandardMaterial({ color: 0x9c1f33, bumpMap: tex.velvet, bumpScale: 5, roughness: 0.85 });
  const glass = new THREE.MeshStandardMaterial({ map: tex.night, emissiveMap: tex.night, emissive: 0xffffff, emissiveIntensity: 0.75, roughness: 0.25 });
  const wax = (color: number, glow: number) => new THREE.MeshStandardMaterial({ color, emissive: glow, emissiveMap: tex.waxGlow, emissiveIntensity: 0.95, roughness: 0.38, bumpMap: tex.wax, bumpScale: 1.6 });
  const greenWax = wax(0x1f8f3c, 0x2fd04f);
  const redWax = wax(0xc2202a, 0xff3a28);
  const flame = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.6, 2, 0.6) });
  const wick = new THREE.MeshStandardMaterial({ color: 0x1b1210, roughness: 1, bumpMap: tex.paper });

  // Floor, ceiling, walls.
  const floor = new THREE.PlaneGeometry(WALL * 2, PERIOD).rotateX(-Math.PI / 2).translate(0, 0, -PERIOD / 2);
  const floorUv = floor.attributes.uv;
  for (let i = 0; i < floorUv.count; i += 1) floorUv.setXY(i, floorUv.getX(i) * 5, floorUv.getY(i) * 6);
  tile(floor, wood, 'receive');
  tile(new THREE.PlaneGeometry(WALL * 2, PERIOD).rotateX(Math.PI / 2).translate(0, HEIGHT, -PERIOD / 2), ceiling);
  const walls: THREE.BufferGeometry[] = [];
  const panels: THREE.BufferGeometry[] = [];
  const rails: THREE.BufferGeometry[] = [];
  const columns: THREE.BufferGeometry[] = [];
  const panes: THREE.BufferGeometry[] = [];
  const drapes: THREE.BufferGeometry[] = [];
  for (const side of [-1, 1]) {
    const wall = new THREE.PlaneGeometry(PERIOD, HEIGHT - 1.5).rotateY((-side * Math.PI) / 2).translate(side * WALL, 1.5 + (HEIGHT - 1.5) / 2, -PERIOD / 2);
    const uv = wall.attributes.uv;
    for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * 4, uv.getY(i) * 3);
    walls.push(wall);
    panels.push(block(0.3, 1.5, PERIOD, side * (WALL - 0.05), 0.75, -PERIOD / 2));
    rails.push(block(0.4, 0.12, PERIOD, side * (WALL - 0.1), 1.55, -PERIOD / 2), block(0.45, 0.3, PERIOD, side * (WALL - 0.15), HEIGHT - 0.35, -PERIOD / 2), block(0.35, 0.16, PERIOD, side * (WALL - 0.1), 0.08, -PERIOD / 2));
    for (const bay of [0, 1]) {
      const edge = -bay * 12;
      columns.push(new THREE.CylinderGeometry(0.42, 0.5, HEIGHT - 1, 14).translate(side * (WALL - 0.1), HEIGHT / 2, edge));
      rails.push(new THREE.CylinderGeometry(0.62, 0.45, 0.5, 14).translate(side * (WALL - 0.1), HEIGHT - 0.8, edge), new THREE.CylinderGeometry(0.55, 0.66, 0.5, 14).translate(side * (WALL - 0.1), 0.25, edge));
      const mid = edge - 6;
      panes.push(new THREE.PlaneGeometry(3, 5).rotateY((-side * Math.PI) / 2).translate(side * (WALL - 0.06), 4.7, mid));
      for (const wing of [-1, 1]) drapes.push(new THREE.CylinderGeometry(0.42, 0.62, 5.9, 10, 1).scale(0.55, 1, 1.15).translate(side * (WALL - 0.3), 4.6, mid + wing * 1.75));
      drapes.push(block(0.5, 0.9, 5, side * (WALL - 0.3), 7.6, mid));
      rails.push(block(0.56, 0.14, 5.1, side * (WALL - 0.3), 7.15, mid));
    }
  }
  for (const beam of [0, -12]) rails.push(block(WALL * 2, 0.22, 0.5, 0, HEIGHT - 0.1, beam));
  // One chandelier to a stretch: a ring of little lights well above the moons.
  const bulbs: THREE.BufferGeometry[] = [];
  for (const [radius, y] of [[1.5, 9.0], [0.85, 9.35]] as ReadonlyArray<readonly [number, number]>) {
    rails.push(new THREE.TorusGeometry(radius, 0.06, 6, 28).rotateX(Math.PI / 2).translate(0, y, -12));
    for (let i = 0; i < 10; i += 1) bulbs.push(new THREE.SphereGeometry(0.085, 8, 6).scale(1, 1.7, 1).translate(Math.cos((i / 10) * Math.PI * 2) * radius, y + 0.2, -12 + Math.sin((i / 10) * Math.PI * 2) * radius));
  }
  rails.push(new THREE.CylinderGeometry(0.04, 0.04, 1, 6).translate(0, 9.5, -12));
  tile(mergeGeometries(walls), paper);
  tile(mergeGeometries(panels), panel, 'receive');
  tile(mergeGeometries(rails), gilt);
  tile(mergeGeometries(columns), plaster);
  tile(mergeGeometries(panes), glass);
  tile(mergeGeometries(drapes), curtain);
  tile(mergeGeometries(bulbs), flame);

  // The name of the game, in lights across the hall. It hangs above the tallest person who will ever run under it.
  const board = new THREE.PlaneGeometry(9.4, 1.76, 20, 1);
  const bend = board.attributes.position;
  for (let i = 0; i < bend.count; i += 1) { const x = bend.getX(i) / 4.7; bend.setXYZ(i, bend.getX(i), bend.getY(i) - 0.9 + x * x * 0.35, x * x * 1.1); }
  board.computeVertexNormals();
  const signs = tile(board, new THREE.MeshStandardMaterial({ map: tex.sign, emissive: 0xffffff, emissiveMap: tex.sign, emissiveIntensity: 0.9, bumpMap: tex.paper, bumpScale: 0.2, roughness: 0.5, side: THREE.DoubleSide }));

  // The standing candles: green and red, turn about.
  const standing = waxShape(5.9, 0.68);
  const oneFlame = flameShape().scale(1.7, 1.5, 1.7);
  const spots: Array<{ x: number; z: number; green: boolean }> = [
    { x: -CANDLE_X, z: -6, green: true }, { x: CANDLE_X, z: -6, green: false }, { x: -CANDLE_X, z: -18, green: false }, { x: CANDLE_X, z: -18, green: true },
  ];
  const place = (shape: THREE.BufferGeometry, y: number, green: boolean | null) => mergeGeometries(spots.filter((s) => green === null || s.green === green).map((s) => shape.clone().translate(s.x, y, s.z)));
  // Each colour is its own dancer: wax, wick and flame squash and stretch together, green on the beat and red off it.
  const dancers = [true, false].map((green) => [
    tile(place(standing, 0.18, green), green ? greenWax : redWax, 'cast'),
    tile(place(new THREE.CylinderGeometry(0.05, 0.06, 0.5, 6), 6.05, green), wick),
    tile(place(oneFlame, 6.15, green), flame),
  ]);
  tile(place(new THREE.CylinderGeometry(1.15, 0.8, 0.22, 22), 0.11, null), gilt, 'receive');

  // Candlelight that travels with the candles. A light changes candle only while it is dark.
  const lights = [-1, -1, 1, 1].map((side) => {
    const light = new THREE.PointLight(0xffffff, 0, 26, 1.3);
    group.add(light);
    return { light, side };
  });

  // ---- the crowd -----------------------------------------------------------
  const rand = makeRng(4);
  const crowdCount = kit.quality === 'low' ? 30 : 60;
  const cloth = new THREE.MeshStandardMaterial({ roughness: 0.85, bumpMap: tex.weave, bumpScale: 0.5 });
  const skin = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, bumpMap: tex.paper, bumpScale: 0.2 });
  const felt = new THREE.MeshStandardMaterial({ color: 0x241a2e, roughness: 0.7, bumpMap: tex.weave, bumpScale: 0.4 });
  const bodyShape = new THREE.LatheGeometry([[0, 0], [0.44, 0], [0.36, 0.45], [0.23, 0.85], [0.3, 1.1], [0.24, 1.3], [0, 1.36]].map(([x, y]) => new THREE.Vector2(x, y)), 12);
  // Heads with round eyes and a mouth wide open, and both hands in the air. The skin colour is laid over all of it.
  const headShape = mergeGeometries([
    tinted(new THREE.SphereGeometry(0.23, 12, 9).translate(0, 1.55, 0), 0xffffff),
    tinted(new THREE.SphereGeometry(0.05, 6, 5).translate(0, 1.55, 0.23), 0xffd9d0),
    tinted(new THREE.SphereGeometry(0.07, 8, 6).scale(1, 1.25, 0.5).translate(0, 1.44, 0.195), 0x2a0f1c),
    ...[-1, 1].flatMap((s) => [
      tinted(new THREE.SphereGeometry(0.034, 6, 5).translate(s * 0.085, 1.61, 0.205), 0x1a0d12),
      tinted(new THREE.SphereGeometry(0.075, 7, 5).translate(s * 0.5, 1.86, 0.06), 0xffffff),
    ]),
  ]);
  const sleeveShape = mergeGeometries([-1, 1].map((s) => new THREE.CylinderGeometry(0.055, 0.08, 0.82, 7).translate(0, 0.41, 0).rotateZ(-s * 0.42).translate(s * 0.17, 1.12, 0.03)));
  const hatShape = mergeGeometries([new THREE.CylinderGeometry(0.2, 0.19, 0.36, 12).translate(0, 1.92, 0), new THREE.CylinderGeometry(0.32, 0.32, 0.035, 14).translate(0, 1.75, 0)]);
  const bodies = new THREE.InstancedMesh(bodyShape, cloth, crowdCount);
  const heads = new THREE.InstancedMesh(headShape, skin, crowdCount);
  const sleeves = new THREE.InstancedMesh(sleeveShape, cloth, crowdCount);
  const hats = new THREE.InstancedMesh(hatShape, felt, crowdCount);
  const people: Array<{ x: number; z: number; tall: number; beat: number; hat: boolean }> = [];
  const gowns = [0xd8475f, 0x3f9a78, 0xf0b64c, 0x5a6fd0, 0xe98bb0, 0x2b2438, 0x2b2438];
  const skins = [0xf2c9a4, 0xd9a074, 0x9b6440, 0x6e452c, 0xf5d7bd];
  const tint = new THREE.Color();
  for (let i = 0; i < crowdCount; i += 1) {
    const side = i % 2 === 0 ? -1 : 1;
    const gown = gowns[Math.floor(rand() * gowns.length)];
    // Between the candles, never inside one.
    const slot = Math.floor(i / 2);
    const lane = (slot * 2.9) % (PERIOD * 3);
    const nearCandle = Math.abs(((lane + 6) % 12) - 0) < 1.3 || Math.abs(((lane + 6) % 12) - 12) < 1.3;
    people.push({ x: side * (nearCandle ? 9.1 : 8.2 + rand() * 0.8), z: -lane + 14, tall: 0.92 + rand() * 0.28, beat: rand() * Math.PI * 2, hat: gown === 0x2b2438 });
    bodies.setColorAt(i, tint.setHex(gown));
    sleeves.setColorAt(i, tint);
    heads.setColorAt(i, tint.setHex(skins[Math.floor(rand() * skins.length)]));
  }
  for (const mesh of [bodies, heads, sleeves, hats]) { mesh.frustumCulled = false; moving.add(mesh); }
  // Four of them brought placards, and they are not on the rider's side. They lean out over the crowd.
  const placards: THREE.BufferGeometry[] = [];
  const sticks: THREE.BufferGeometry[] = [];
  [{ side: -1, z: -2.6 }, { side: 1, z: -9.4 }, { side: -1, z: -14.6 }, { side: 1, z: -21.4 }].forEach(({ side, z }, i) => {
    const card = new THREE.BoxGeometry(1.9, 0.95, 0.05);
    const at = card.attributes.uv;
    for (let k = 0; k < at.count; k += 1) at.setXY(k, at.getX(k), 1 - (i + 1 - at.getY(k)) / 4);
    placards.push(card.rotateZ(side * 0.08).rotateY(-side * 0.5).translate(side * 7.9, 2.95, z));
    sticks.push(new THREE.CylinderGeometry(0.035, 0.035, 1.6, 6).translate(side * 7.9, 1.8, z - 0.04));
  });
  const waved = [
    tile(mergeGeometries(placards), new THREE.MeshStandardMaterial({ map: tex.placards, emissive: 0xffffff, emissiveMap: tex.placards, emissiveIntensity: 0.18, bumpMap: tex.paper, bumpScale: 0.3, roughness: 0.85 })),
    tile(mergeGeometries(sticks), panel),
  ];
  const pose = new THREE.Object3D();

  // ---- the candles that fall ----------------------------------------------
  const fallerWax = waxShape(FALLER_LENGTH, 0.5);
  const stripe = new THREE.MeshStandardMaterial({ color: 0x120806, emissive: 0xff5a1c, emissiveIntensity: 2.4, emissiveMap: tex.glow, map: tex.glow, transparent: true, depthWrite: false, roughness: 1 });
  // Only the candles that are going to fall have faces: a face means move. They wake up, look worried, and scream.
  const paint = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, bumpMap: tex.paper, bumpScale: 0.1 });
  const eyes = mergeGeometries([-1, 1].flatMap((s) => [
    tinted(new THREE.SphereGeometry(0.2, 14, 10).scale(1, 1.2, 0.5).translate(s * 0.21, 0, 0.46), 0xffffff),
    tinted(new THREE.SphereGeometry(0.085, 10, 8).translate(s * 0.17, -0.03, 0.55), 0x1a0d12),
    tinted(new THREE.BoxGeometry(0.3, 0.075, 0.07).rotateZ(-s * 0.45).translate(s * 0.23, 0.34, 0.5), 0x1a0d12),
  ]));
  const yell = mergeGeometries([
    tinted(new THREE.SphereGeometry(0.2, 14, 10).scale(1, 1, 0.35).translate(0, 0, 0.47), 0x2a0f1c),
    tinted(new THREE.SphereGeometry(0.12, 10, 8).scale(1, 0.6, 0.35).translate(0, -0.09, 0.51), 0xff7f8f),
  ]);
  const fallers = [0, 1, 2, 3, 4, 5].map(() => {
    const holder = new THREE.Group();
    const body = new THREE.Mesh(fallerWax, greenWax);
    body.castShadow = true;
    const fire = new THREE.Mesh(oneFlame, flame);
    fire.position.y = FALLER_LENGTH - 0.05;
    const look = new THREE.Mesh(eyes, paint);
    const mouth = new THREE.Mesh(yell, paint);
    look.position.y = FALLER_LENGTH * 0.72;
    mouth.position.y = FALLER_LENGTH * 0.72 - 0.52;
    holder.add(body, fire, look, mouth);
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.6, 0.16, 18).translate(0, 0.08, 0), gilt);
    const mark = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), stripe);
    mark.position.y = 0.02;
    group.add(holder, dish, mark);
    const slot: { shown: FallingCandle | null; hitAt: number } = { shown: null, hitAt: 0 };
    return { holder, body, fire, look, mouth, dish, mark, slot };
  });

  return {
    group,
    update(dt, clock, distance, cheer, flash, giantZ) {
      const slid = distance % PERIOD;
      moving.position.z = slid;
      for (let i = 0; i < TILES; i += 1) {
        // Each sign hangs from its top edge. It swings flat against the ceiling as it comes close, so it never
        // hides the ride, and the giant's head knocks it up there sooner.
        const at = FIRST - i * PERIOD - 2;
        const gap = giantZ === null ? 99 : Math.abs(at + slid - giantZ - 1);
        const knock = Math.max(0, Math.min(1, Math.max(1.5 - gap / 6, (at + slid + 15) / 6)));
        pose.position.set(0, 8.65 + knock * 0.75, at);
        pose.rotation.set(-knock * 1.45 + Math.sin(clock * 2 + i) * 0.04, 0, 0);
        pose.scale.setScalar(1);
        pose.updateMatrix();
        signs.setMatrixAt(i, pose.matrix);
      }
      signs.instanceMatrix.needsUpdate = true;
      const flicker = 1 + Math.sin(clock * 17) * 0.05 + Math.sin(clock * 29) * 0.04;
      dancers.forEach((parts, i) => {
        const bounce = 1 + Math.sin(clock * 6.5 + i * Math.PI) * (0.012 + cheer * 0.06);
        for (const part of parts) part.scale.y = bounce;
        parts[2].position.y = (flicker - 1) * 1.5;
      });
      for (const part of waved) part.position.y = Math.abs(Math.sin(clock * (3 + cheer * 4))) * (0.08 + cheer * 0.4);
      for (let i = 0; i < lights.length; i += 1) {
        const { light, side } = lights[i];
        // Candles on a side stand 12 m apart, so the two nearest are the ones in the last and the next 12 m.
        const step = distance + 6;
        const index = Math.floor(step / 12) + (i % 2);
        const z = step - index * 12;
        const green = (index % 2 === 0) === (side < 0);
        light.position.set(side * (CANDLE_X - 1.6), 6.2, z);
        light.color.copy(green ? GREEN_LIGHT : RED_LIGHT);
        const near = Math.max(0, 1 - Math.abs(z) / 12);
        light.intensity = 46 * near * flicker * (1 + flash * 1.4);
      }
      for (let i = 0; i < people.length; i += 1) {
        const p = people[i];
        const jump = Math.abs(Math.sin(clock * (4 + cheer * 5) + p.beat)) * (0.06 + cheer * 0.42);
        pose.position.set(p.x, jump, p.z);
        pose.rotation.set(0, p.x < 0 ? Math.PI / 2 : -Math.PI / 2, Math.sin(clock * 5 + p.beat) * (0.05 + cheer * 0.12));
        pose.scale.setScalar(p.tall);
        pose.updateMatrix();
        bodies.setMatrixAt(i, pose.matrix);
        heads.setMatrixAt(i, pose.matrix);
        sleeves.setMatrixAt(i, pose.matrix);
        if (!p.hat) pose.scale.setScalar(0.001); else pose.position.y += cheer * jump * 1.6;
        pose.updateMatrix();
        hats.setMatrixAt(i, pose.matrix);
      }
      bodies.instanceMatrix.needsUpdate = true;
      heads.instanceMatrix.needsUpdate = true;
      sleeves.instanceMatrix.needsUpdate = true;
      hats.instanceMatrix.needsUpdate = true;
    },
    candles(clock, list, distance, calm) {
      const near = list.filter((c) => c.at - distance > -12 && c.at - distance < 70).slice(0, fallers.length);
      fallers.forEach((f, i) => {
        const c = near.length > i ? near[i] : null;
        f.holder.visible = c !== null;
        f.dish.visible = c !== null;
        f.mark.visible = c !== null && c.tipping && !c.passed;
        if (!c) return;
        const z = distance - c.at;
        const rest = c.landed ? 0 : Math.sin(clock * 21) * (c.tipping ? 0.03 : 0);
        f.holder.position.set(c.side * FALLER_X, 0.12 + c.fall * 0.36, z);
        f.holder.rotation.z = c.side * (c.fall * (Math.PI / 2) + rest);
        // It lands like rubber: flat, then long, then still.
        if (f.slot.shown !== c) { f.slot.shown = c; f.slot.hitAt = clock - 9; }
        if (!c.landed) f.slot.hitAt = clock;
        const since = clock - f.slot.hitAt;
        const thud = c.landed ? Math.exp(-since * 5) * Math.cos(since * 24) * 0.2 : 0;
        f.holder.scale.set(1 - thud * 1.6, 1 + thud, 1 + thud);
        f.dish.position.set(c.side * FALLER_X, 0, z);
        f.body.material = c.side < 0 ? greenWax : redWax;
        f.fire.visible = !c.landed;
        // Asleep until its time comes, then wide awake; flat out, it is done.
        const awake = c.landed ? 0.35 : c.tipping ? 1.25 : 0.7;
        f.look.scale.set(awake > 1 ? 1.15 : 1, awake, 1);
        const cry = c.landed ? 0.25 : c.tipping ? 1.1 + Math.sin(clock * 26) * (calm ? 0 : 0.25) + c.fall * 0.6 : 0.3;
        f.mouth.scale.set(c.landed ? 1.3 : 0.8 + cry * 0.25, cry, 1);
        f.mark.position.set(c.side * (FALLER_X - FALLER_LENGTH / 2), 0.02, z);
        const beat = calm ? 1 : 0.75 + Math.sin(clock * 18) * 0.25;
        f.mark.scale.set(FALLER_LENGTH * 1.45, 1, 4.4 * beat);
      });
    },
  };
}
