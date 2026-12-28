// The two people in the joke: a cowboy in a bathrobe, and Nana, whose rug it is. Simple shapes, with arms
// and legs that are drawn between two points every frame, so they stretch when they have to.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { NANA_AHEAD } from './rules';
import type { Textures } from './textures';

const UP = new THREE.Vector3(0, 1, 0);
const across = new THREE.Vector3();

/** A tube from a to b. */
class Limb {
  readonly mesh: THREE.Mesh;
  constructor(material: THREE.Material, radius: number, end = radius) {
    this.mesh = new THREE.Mesh(new THREE.CylinderGeometry(end, radius, 1, 10, 1).translate(0, 0.5, 0), material);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
  }
  set(a: THREE.Vector3, b: THREE.Vector3): void {
    across.subVectors(b, a);
    const long = Math.max(0.01, across.length());
    this.mesh.position.copy(a);
    this.mesh.scale.set(1, long, 1);
    this.mesh.quaternion.setFromUnitVectors(UP, across.divideScalar(long));
  }
}

/** Two tubes with a joint that bends toward `bend`. */
class Bent {
  readonly upper: Limb;
  readonly lower: Limb;
  readonly joint: THREE.Mesh;
  private middle = new THREE.Vector3();
  constructor(material: THREE.Material, radius: number, lower: THREE.Material = material) {
    this.upper = new Limb(material, radius, radius * 0.92);
    this.lower = new Limb(lower, radius * 0.92, radius * 0.72);
    this.joint = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.96, 10, 8), material);
    this.joint.castShadow = true;
  }
  addTo(group: THREE.Group): void { group.add(this.upper.mesh, this.lower.mesh, this.joint); }
  set(a: THREE.Vector3, b: THREE.Vector3, bend: THREE.Vector3, reach: number): void {
    const gap = a.distanceTo(b);
    const out = Math.sqrt(Math.max(0, reach * reach - gap * gap)) / 2;
    this.middle.addVectors(a, b).multiplyScalar(0.5).addScaledVector(bend, out + 0.02);
    this.upper.set(a, this.middle);
    this.lower.set(this.middle, b);
    this.joint.position.copy(this.middle);
  }
}

const v = (x = 0, y = 0, z = 0): THREE.Vector3 => new THREE.Vector3(x, y, z);

const clampTilt = (tilt: number): number => Math.max(-1, Math.min(1, tilt));

/** One colour over a whole shape, so that shapes of many colours can be one mesh. */
export function tinted(geometry: THREE.BufferGeometry, hex: number): THREE.BufferGeometry {
  const c = new THREE.Color(hex);
  const count = geometry.attributes.position.count;
  const colours = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) { colours[i * 3] = c.r; colours[i * 3 + 1] = c.g; colours[i * 3 + 2] = c.b; }
  geometry.setAttribute('color', new THREE.BufferAttribute(colours, 3));
  return geometry;
}

/** A top hat, a party hat, a fez and a crown, each standing on its brim. */
function extraHats(tex: Textures): THREE.Mesh[] {
  const felt = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, bumpMap: tex.weave, bumpScale: 0.4 });
  const spikes = [0, 1, 2, 3, 4, 5].map((i) => tinted(new THREE.ConeGeometry(0.06, 0.16, 6).translate(Math.cos((i / 6) * Math.PI * 2) * 0.16, 0.2, Math.sin((i / 6) * Math.PI * 2) * 0.16), 0xffc23a));
  return [
    mergeGeometries([tinted(new THREE.CylinderGeometry(0.21, 0.19, 0.36, 16).translate(0, 0.18, 0), 0x2b2438), tinted(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 18), 0x2b2438), tinted(new THREE.CylinderGeometry(0.197, 0.195, 0.07, 16).translate(0, 0.06, 0), 0xd8475f)]),
    mergeGeometries([tinted(new THREE.CylinderGeometry(0.05, 0.2, 0.4, 14).translate(0, 0.2, 0), 0x3fbf6a), tinted(new THREE.TorusGeometry(0.13, 0.025, 6, 14).rotateX(Math.PI / 2).translate(0, 0.18, 0), 0xfff4d6), tinted(new THREE.SphereGeometry(0.08, 10, 8).translate(0, 0.42, 0), 0xffd35c)]),
    mergeGeometries([tinted(new THREE.CylinderGeometry(0.15, 0.2, 0.28, 16).translate(0, 0.14, 0), 0xc2202a), tinted(new THREE.SphereGeometry(0.05, 8, 6).translate(0.19, 0.2, 0), 0xffd35c), tinted(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 5).rotateZ(1.2).translate(0.1, 0.27, 0), 0xffd35c)]),
    mergeGeometries([tinted(new THREE.CylinderGeometry(0.19, 0.18, 0.16, 16, 1, true).translate(0, 0.08, 0), 0xffc23a), ...spikes, tinted(new THREE.SphereGeometry(0.045, 8, 6).translate(0, 0.08, 0.185), 0xff5a45)]),
  ].map((geometry) => new THREE.Mesh(geometry, felt));
}

function cast(mesh: THREE.Mesh): THREE.Mesh { mesh.castShadow = true; return mesh; }

// ---- the rider ---------------------------------------------------------------

export interface RiderPose {
  clock: number;
  x: number;
  /** The height of the rug underfoot, and how far above it he is. */
  foot: number; air: number;
  tiltX: number; tiltZ: number;
  leanX: number;
  buck: number;
  mode: 'ride' | 'fallen' | 'won';
  after: number;
  /** A moon close enough to grab at, in the world. */
  moon: THREE.Vector3 | null;
  /** Hats the crowd has thrown on top of his own. */
  hats: number;
  /** How far past the rug's edge the fall has carried him, across the floor. */
  slide: number;
}

export interface Rider {
  group: THREE.Group;
  /** His raised hand, in the world, at the last pose. */
  hand: THREE.Vector3;
  head: THREE.Vector3;
  pose(dt: number, p: RiderPose): void;
}

export function buildRider(tex: Textures): Rider {
  const robe = new THREE.MeshStandardMaterial({ color: 0x18a7a0, roughness: 0.95, bumpMap: tex.weave, bumpScale: 0.8, side: THREE.DoubleSide });
  const trim = new THREE.MeshStandardMaterial({ color: 0xffd35c, roughness: 0.9, bumpMap: tex.weave, bumpScale: 0.6 });
  const pyjama = new THREE.MeshStandardMaterial({ map: tex.stripes, bumpMap: tex.weave, bumpScale: 0.3, roughness: 0.9 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xf0b98c, roughness: 0.65, bumpMap: tex.paper, bumpScale: 0.15 });
  const hide = new THREE.MeshStandardMaterial({ color: 0xa9672f, roughness: 0.75, bumpMap: tex.paper, bumpScale: 0.5 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2a1610, roughness: 0.8, bumpMap: tex.paper, bumpScale: 0.3 });
  const white = new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.6, bumpMap: tex.paper, bumpScale: 0.1 });

  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  // Robe: a flared coat with a sash and a collar.
  const coat = cast(new THREE.Mesh(new THREE.LatheGeometry([[0.45, -0.42], [0.38, -0.12], [0.27, 0.12], [0.31, 0.42], [0.29, 0.6], [0.12, 0.7], [0, 0.71]].map(([x, y]) => new THREE.Vector2(x, y)), 18), robe));
  coat.scale.z = 0.82;
  const sash = cast(new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.05, 8, 20).rotateX(Math.PI / 2).scale(1, 1.2, 0.82).translate(0, 0.12, 0), trim));
  const tails = [-1, 1].map((side) => {
    const tail = cast(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.42, 0.03).translate(0, -0.21, 0), trim));
    tail.position.set(side * 0.07, 0.1, 0.24);
    return tail;
  });
  const collar = cast(new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.055, 8, 16).rotateX(Math.PI / 2).translate(0, 0.66, 0), trim));
  // A yellow star on his back, for the camera.
  const star = new THREE.Shape();
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? 0.15 : 0.065;
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    if (i === 0) star.moveTo(Math.cos(a) * r, Math.sin(a) * r); else star.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const badge = new THREE.Mesh(new THREE.ExtrudeGeometry(star, { depth: 0.02, bevelEnabled: false }), trim);
  badge.position.set(0, 0.42, 0.245);
  body.add(coat, sash, ...tails, collar, badge);

  // Head: he faces the way the rug goes, away from the camera, until he lands.
  const head = new THREE.Group();
  head.position.y = 0.92;
  head.add(cast(new THREE.Mesh(new THREE.SphereGeometry(0.235, 18, 14).scale(1, 1.08, 1), skin)));
  head.add(cast(new THREE.Mesh(mergeGeometries([
    new THREE.SphereGeometry(0.07, 10, 8).translate(0, 0, -0.25),
    new THREE.SphereGeometry(0.06, 8, 6).translate(-0.235, 0, 0), new THREE.SphereGeometry(0.06, 8, 6).translate(0.235, 0, 0),
  ]), skin)));
  head.add(new THREE.Mesh(mergeGeometries([-1, 1].map((s) => new THREE.SphereGeometry(0.062, 10, 8).translate(s * 0.09, 0.07, -0.2))), white));
  head.add(new THREE.Mesh(mergeGeometries([
    ...[-1, 1].map((s) => new THREE.SphereGeometry(0.028, 8, 6).translate(s * 0.09, 0.07, -0.255)),
    ...[-1, 1].map((s) => new THREE.CapsuleGeometry(0.05, 0.13, 4, 8).rotateZ(Math.PI / 2 + s * 0.45).translate(s * 0.1, -0.1, -0.22)),
    new THREE.SphereGeometry(0.24, 14, 8, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.26).translate(0, 0.02, 0.025),
  ]), dark));
  body.add(head);

  const hat = new THREE.Group();
  const brim = new THREE.CylinderGeometry(0.52, 0.52, 0.035, 28, 3);
  const spot = brim.attributes.position;
  for (let i = 0; i < spot.count; i += 1) {
    const x = spot.getX(i) / 0.52;
    spot.setXYZ(i, spot.getX(i) * 0.86, spot.getY(i) + x * x * 0.2, spot.getZ(i) * 1.05);
  }
  brim.computeVertexNormals();
  hat.add(cast(new THREE.Mesh(brim, hide)));
  hat.add(cast(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.25, 0.3, 18).scale(0.9, 1, 1.1).translate(0, 0.16, 0), hide)));
  hat.add(new THREE.Mesh(new THREE.CylinderGeometry(0.243, 0.255, 0.06, 18).scale(0.9, 1, 1.1).translate(0, 0.05, 0), trim));
  head.add(hat);
  // Each time Nana gets help, the crowd throws him another hat, and he wears them all.
  const tall = [0.3, 0.37, 0.28, 0.4];
  const stack = extraHats(tex).map((mesh) => { mesh.visible = false; mesh.castShadow = true; head.add(mesh); return { mesh, worn: 0 }; });
  let sway = 0;

  const legs = [-1, 1].map(() => new Bent(pyjama, 0.115));
  const arms = [-1, 1].map(() => new Bent(robe, 0.095));
  const socks = [-1, 1].map(() => cast(new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8).scale(0.85, 0.62, 1.45), trim)));
  const hands = [-1, 1].map(() => cast(new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), skin)));
  for (const limb of [...legs, ...arms]) limb.addTo(group);
  group.add(...socks, ...hands);

  const hand = v();
  const headAt = v();
  const hip = v(); const sole = v(); const bend = v(); const shoulder = v(); const palm = v(); const goal = v();
  const reachTo = v(0.5, 2.5, 0);
  let grabbing = 0;
  let from = { x: 0, z: 0, y: 0 };
  let wasFallen = false;
  let spin = 1;
  // Squash and stretch: a spring that hops, landings and bucks kick.
  let stretch = 0;
  let stretching = 0;
  let wasUp = false;
  let lastBuck = 0;

  return {
    group, hand, head: headAt,
    pose(dt, p) {
      const fallen = p.mode === 'fallen';
      if (fallen && !wasFallen) {
        from = { x: p.tiltX, z: p.tiltZ, y: p.foot + p.air };
        spin = p.tiltZ >= 0 ? 1 : -1;
      }
      wasFallen = fallen;
      // How much of the closing pose he is in: sat on the floor, or triumphant.
      const flight = fallen ? Math.min(1, p.after / 0.8) : 0;
      const sat = fallen ? Math.min(1, Math.max(0, p.after - 0.62) / 0.18) : 0;
      if (fallen) {
        const height = Math.max(0, from.y + 5.4 * p.after - 7.6 * p.after * p.after);
        const bounce = p.after > 0.8 ? Math.abs(Math.sin((p.after - 0.8) * 9)) * 0.28 * Math.exp(-(p.after - 0.8) * 5) : 0;
        group.position.set(p.x + p.slide, height + bounce, flight * 1.2);
        const ease = 1 - Math.pow(1 - flight, 1.6);
        group.rotation.set(from.z * 0.9 * (1 - ease) + spin * Math.PI * 2 * ease, Math.PI * ease, -from.x * 1.05 * (1 - ease));
      } else {
        group.position.set(p.x, p.foot + p.air, 0);
        const cheer = p.mode === 'won' ? Math.min(1, p.after * 2) : 0;
        group.rotation.set(p.tiltZ * 0.85, Math.PI * cheer, -p.tiltX * 1.05);
      }

      const up = !fallen && p.air > 0.02;
      if (up !== wasUp) stretching += up ? 5.5 : -6.5;
      if (p.buck > lastBuck + 0.2) stretching -= 2.2 * p.buck;
      if (fallen && p.after > 0.8 && p.after - dt <= 0.8) stretching -= 9;
      wasUp = up;
      lastBuck = p.buck;
      stretching += (-190 * stretch - 11 * stretching) * dt;
      stretch = Math.max(-0.42, Math.min(0.42, stretch + stretching * dt));
      group.scale.set(1 - stretch * 0.6, 1 + stretch, 1 - stretch * 0.6);

      // Crouched over the rug, sunk further by a buck, loose in the air.
      const jiggle = Math.sin(p.clock * 9) * 0.03;
      const hips = fallen ? 0.72 - sat * 0.56 : 0.74 - p.buck * 0.16 + jiggle + Math.min(0.14, p.air * 0.3);
      body.position.set(0, hips + 0.12, 0.02);
      body.rotation.set(fallen ? -0.12 * sat : -0.2 - p.buck * 0.25 + p.tiltZ * -0.3, 0, fallen ? 0 : p.tiltX * 0.55 - p.leanX * 0.42);
      head.rotation.set(fallen ? 0.15 * sat : 0.12, fallen && sat >= 1 ? Math.sin(p.clock * 7) * 0.35 : 0, fallen ? 0 : p.leanX * 0.2);
      body.updateMatrix();
      const fling = fallen ? Math.max(0, 3.4 * p.after - 2.35 * p.after * p.after) : p.mode === 'won' ? Math.abs(Math.sin(p.after * 6)) * 0.55 : Math.min(0.3, p.air * 0.28);
      hat.position.set(0, 0.17 + fling, 0);
      hat.rotation.set(0.08, fallen ? p.after * 9 : 0, fallen ? 0.24 : Math.sin(p.clock * 9) * 0.05);
      sway += (clampTilt(p.tiltX) - sway) * Math.min(1, dt * 7);
      let top = 0.17 + 0.29;
      stack.forEach((extra, i) => {
        extra.worn = i < p.hats ? Math.min(1, extra.worn + dt * 3.4) : 0;
        extra.mesh.visible = extra.worn > 0;
        const drop = 1 - extra.worn;
        const loose = fling * (1.25 + i * 0.3);
        const out = (i % 2 === 0 ? 1 : -1) * (fallen ? p.after * (0.7 + i * 0.35) : 0);
        extra.mesh.position.set((sway - p.tiltX) * 0.2 * (i + 1) + Math.sin(p.clock * 9 + i) * 0.012 * (i + 1) + out, top + loose + drop * drop * 2.6, 0);
        extra.mesh.rotation.set(drop * 5, fallen ? p.after * (6 + i * 2) : i, (sway - p.tiltX) * 0.2 * (i + 1));
        top += tall[i];
      });
      tails.forEach((tail, i) => { tail.rotation.set(0.7 + Math.sin(p.clock * 13 + i) * 0.35, 0, (i - 0.5) * 0.5); });

      legs.forEach((leg, i) => {
        const side = i === 0 ? -1 : 1;
        hip.set(side * 0.13, hips, 0);
        const kick = p.air > 0.05 && !fallen ? 0.18 : 0;
        sole.set(side * (0.4 + kick), 0.09 + kick * 0.7, side * -0.12);
        if (fallen) {
          const flail = Math.sin(p.clock * 22 + side) * 0.3 * (1 - sat);
          sole.set(side * (0.42 + flail), 0.12 + (1 - sat) * 0.1 + flail * 0.5, -0.62 * sat - 0.1);
        }
        bend.set(side * 0.75, 0.15, -0.65).normalize();
        leg.set(hip, sole, bend, 0.84);
        socks[i].position.copy(sole);
        socks[i].rotation.set(fallen ? sat * 1.1 : 0, -side * 0.45, 0);
      });

      // The right hand is up like a rodeo rider's and goes for the moon; the left keeps him steady.
      group.updateMatrixWorld(true);
      const wave = Math.sin(p.clock * 7);
      const near = p.moon !== null && !fallen;
      grabbing += ((near ? 1 : 0) - grabbing) * Math.min(1, dt * 12);
      goal.set(0.62 + wave * 0.12, 2.05 + Math.abs(wave) * 0.12, 0.05);
      if (p.moon && near) { across.copy(p.moon); group.worldToLocal(across); goal.lerp(across.clampLength(0, 3), grabbing); }
      if (fallen) goal.set(0.5 + sat * 0.1, hips + 0.75 * (1 - sat) + 0.05, 0.35 * sat + wave * 0.2 * (1 - sat));
      reachTo.lerp(goal, Math.min(1, dt * 20));
      arms.forEach((arm, i) => {
        const side = i === 0 ? -1 : 1;
        shoulder.set(side * 0.27, 0.56, 0).applyMatrix4(body.matrix);
        if (side > 0) palm.copy(reachTo);
        else if (fallen) palm.set(-0.6, hips + 0.75 * (1 - sat) + 0.05, 0.35 * sat - wave * 0.2 * (1 - sat));
        else if (p.mode === 'won') palm.set(-0.6, 2.05 + Math.abs(wave) * 0.12, 0);
        else palm.set(-0.72 + p.tiltX * 0.2, 1.15 + p.tiltX * 0.5 + wave * 0.05, -0.12);
        bend.set(side * 0.8, -0.5, 0.2).normalize();
        arm.set(shoulder, palm, bend, 0.78);
        hands[i].position.copy(palm);
      });
      hand.copy(reachTo);
      group.localToWorld(hand);
      headAt.set(0, 0.95, 0);
      body.localToWorld(headAt);
    },
  };
}

// ---- Nana ----------------------------------------------------------------------

export interface NanaPose {
  clock: number;
  /** The rug's place; she runs ahead of it. */
  x: number;
  side: number;
  /** The pull being wound up, 0 to 1. */
  wind: number;
  /** The heave just made, fading from about 1. */
  heave: number;
  speed: number;
  mode: 'ride' | 'fallen' | 'won';
  after: number;
  /** Her jump over a fallen candle. */
  hop: number;
}

export interface Nana {
  group: THREE.Group;
  head: THREE.Vector3;
  /** Where her fists hold the rug, in the world. */
  fists: THREE.Vector3;
  /** How far ahead of its riding place she has carried the rug. */
  carried: number;
  pose(dt: number, p: NanaPose): void;
}

export function buildNana(tex: Textures): Nana {
  const dress = new THREE.MeshStandardMaterial({ map: tex.dots, bumpMap: tex.weave, bumpScale: 0.4, roughness: 0.9 });
  const wool = new THREE.MeshStandardMaterial({ color: 0xe7658c, roughness: 1, bumpMap: tex.weave, bumpScale: 1 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xf3c3a2, roughness: 0.7, bumpMap: tex.paper, bumpScale: 0.25 });
  const hair = new THREE.MeshStandardMaterial({ color: 0xe6e3ec, roughness: 0.9, bumpMap: tex.velvet, bumpScale: 1.2 });
  const curler = new THREE.MeshStandardMaterial({ color: 0xff7fb2, roughness: 0.5, bumpMap: tex.weave, bumpScale: 0.6 });
  const rim = new THREE.MeshStandardMaterial({ color: 0x2b1d2c, roughness: 0.35, metalness: 0.2, bumpMap: tex.paper, bumpScale: 0.1 });
  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, bumpMap: tex.paper, bumpScale: 0.1 });
  const calm = new THREE.Color(0xf3c3a2);
  const cross = new THREE.Color(0xff5a3c);

  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const gown = cast(new THREE.Mesh(new THREE.LatheGeometry([[0.5, -0.3], [0.47, -0.1], [0.4, 0.2], [0.36, 0.38]].map(([x, y]) => new THREE.Vector2(x, y)), 18), dress));
  const cardigan = cast(new THREE.Mesh(new THREE.LatheGeometry([[0.43, 0.08], [0.4, 0.3], [0.34, 0.52], [0.14, 0.66], [0, 0.67]].map(([x, y]) => new THREE.Vector2(x, y)), 18), wool));
  body.add(gown, cardigan);
  const head = new THREE.Group();
  head.position.y = 0.92;
  head.add(cast(new THREE.Mesh(mergeGeometries([new THREE.SphereGeometry(0.3, 18, 14), new THREE.SphereGeometry(0.075, 10, 8).translate(0, -0.03, 0.31)]), skin)));
  head.add(cast(new THREE.Mesh(mergeGeometries([
    new THREE.SphereGeometry(0.325, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.48).rotateX(-0.45),
    new THREE.SphereGeometry(0.17, 12, 10).translate(0, 0.36, -0.08),
  ]), hair)));
  head.add(cast(new THREE.Mesh(mergeGeometries([-0.2, 0, 0.2].map((x) => new THREE.CylinderGeometry(0.065, 0.065, 0.17, 10).rotateZ(Math.PI / 2).translate(x, 0.27 - Math.abs(x) * 0.35, 0.19))), curler)));
  head.add(new THREE.Mesh(mergeGeometries([-1, 1].map((s) => new THREE.SphereGeometry(0.095, 12, 10).scale(1, 1, 0.5).translate(s * 0.12, 0.05, 0.265))), white));
  const pupils = new THREE.Mesh(mergeGeometries([-1, 1].map((s) => new THREE.SphereGeometry(0.036, 8, 6).translate(s * 0.115, 0.04, 0.32))), rim);
  head.add(pupils);
  head.add(new THREE.Mesh(mergeGeometries([
    ...[-1, 1].map((s) => new THREE.TorusGeometry(0.115, 0.02, 6, 18).translate(s * 0.125, 0.05, 0.31)),
    ...[-1, 1].map((s) => new THREE.BoxGeometry(0.17, 0.045, 0.04).rotateZ(s * 0.5).translate(s * 0.12, 0.19, 0.31)),
  ]), rim));
  const mouth = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8).scale(1.1, 0.7, 0.4), rim);
  mouth.position.set(0, -0.15, 0.265);
  head.add(mouth);
  body.add(head);
  const legs = [-1, 1].map(() => new Bent(skin, 0.085));
  const arms = [-1, 1].map(() => new Bent(wool, 0.09));
  const slippers = [-1, 1].map(() => cast(new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 8).scale(0.9, 0.6, 1.5), curler)));
  const hands = [-1, 1].map(() => cast(new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), skin)));
  for (const limb of [...legs, ...arms]) limb.addTo(group);
  group.add(...slippers, ...hands);

  const headAt = v();
  const fists = v(0, 0.85, -2.9);
  const hip = v(); const sole = v(); const bend = v(); const shoulder = v(); const palm = v();
  let x = 0;
  const nana: Nana = {
    group, head: headAt, fists, carried: 0,
    pose(dt, p) {
      const wind = p.wind * p.wind * (3 - 2 * p.wind);
      const want = p.x + (p.mode === 'ride' ? p.side * (wind * 1.7 + p.heave * 0.7) : 0);
      x += (want - x) * Math.min(1, dt * 14);
      const won = p.mode === 'won' ? Math.min(1, p.after / 0.5) : 0;
      const off = p.mode === 'fallen' ? 1 - Math.exp(-p.after * 2.6) : 0;
      nana.carried = off * 5.4 + (p.mode === 'ride' ? p.heave * 0.32 : 0);
      const hopping = p.mode === 'fallen' && p.after > 0.7 ? Math.abs(Math.sin(p.after * 8)) * 0.4 : 0;
      const running = Math.min(1, p.speed / 6) * (1 - won);
      const stride = p.clock * (11 + p.speed * 0.7);
      const crouch = p.mode === 'ride' ? wind * 0.2 : 0;
      group.position.set(x, p.hop + hopping + Math.abs(Math.sin(stride)) * 0.07 * running, -NANA_AHEAD - nana.carried);
      // Beaten, she sits down flat with her slippers in the air.
      group.rotation.set(-won * 0.35, Math.sin(stride) * 0.06 * running, -p.side * p.heave * 0.25);
      const hips = 0.62 - crouch - won * 0.4;
      body.position.y = hips;
      // Digging in: she leans away from the rug the harder she pulls.
      body.rotation.set(-0.16 - wind * 0.2 - Math.min(1, p.heave) * 0.55, 0, p.wind > 0 ? Math.sin(p.clock * 30) * 0.05 * wind + p.side * wind * 0.2 : 0);
      head.rotation.set(p.mode === 'ride' ? 0.18 + wind * 0.2 : -0.1, 0, Math.sin(stride * 0.5) * 0.08);
      // It swells like a kettle, then pops back.
      const swell = p.mode === 'ride' ? wind * 0.34 + Math.sin(p.clock * 34) * wind * 0.05 : hopping * 0.4;
      head.scale.set(1 + swell, 1 + swell * 0.8, 1 + swell);
      const shout = Math.max(wind, Math.min(1, p.heave), hopping * 2, won * (0.6 + Math.sin(p.clock * 9) * 0.4));
      mouth.scale.set(1, 0.5 + shout * 1.5, 1);
      skin.color.copy(calm).lerp(cross, Math.min(1, Math.max(wind, p.heave * 0.7)) * 0.75);
      body.updateMatrix();
      legs.forEach((leg, i) => {
        const side = i === 0 ? -1 : 1;
        hip.set(side * 0.16, hips - 0.15, 0);
        const swing = Math.sin(stride + (i === 0 ? 0 : Math.PI));
        sole.set(side * (0.19 + wind * 0.12), 0.08 + Math.max(0, swing) * 0.24 * running, Math.cos(stride + (i === 0 ? 0 : Math.PI)) * 0.3 * running + wind * 0.15);
        if (won > 0) sole.set(side * (0.2 + won * 0.2), 0.08 + won * 0.3, won * 0.75);
        bend.set(0, 0.1, 1);
        leg.set(hip, sole, bend, 0.56);
        slippers[i].position.copy(sole);
        slippers[i].rotation.set(-won * 1.2, side * 0.2, 0);
      });
      const lift = p.mode === 'fallen' ? off * 0.75 + hopping * 0.6 : wind * -0.22 + Math.min(1, p.heave) * 0.22 - won * 0.62;
      arms.forEach((arm, i) => {
        const side = i === 0 ? -1 : 1;
        shoulder.set(side * 0.33, 0.5, 0.04).applyMatrix4(body.matrix);
        palm.set(side * 0.3, 0.85 + lift, NANA_AHEAD - 3.0);
        bend.set(side, -0.3, 0).normalize();
        arm.set(shoulder, palm, bend, 0.8);
        hands[i].position.copy(palm);
      });
      group.updateMatrixWorld(true);
      fists.set(x, 0.85 + lift + group.position.y, -3.0 - nana.carried);
      headAt.set(0, 1.45, 0);
      body.localToWorld(headAt);
    },
  };
  return nana;
}
