// Paper moons on strings, hung from the ceiling: cream ones at arm's reach, gold ones a hop higher.
import * as THREE from 'three';
import type { Moon } from './ride';
import type { Textures } from './textures';

const POOL = 9;
const CEILING = 10;

interface Hung { group: THREE.Group; moon: THREE.Group; paper: THREE.Mesh; string: THREE.Mesh; showing: Moon | null; age: number }

function crescent(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, 0.62, Math.PI * 0.32, Math.PI * 1.68, false);
  shape.absarc(0.3, 0, 0.525, Math.PI * 1.58, Math.PI * 0.42, true);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.09, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.025, bevelSegments: 2, curveSegments: 20 });
  geometry.translate(0, 0, -0.045);
  return geometry;
}

export interface Moons {
  group: THREE.Group;
  update(dt: number, clock: number, moons: readonly Moon[], distance: number, hand: THREE.Vector3): void;
}

export function buildMoons(tex: Textures): Moons {
  const group = new THREE.Group();
  const cream = new THREE.MeshStandardMaterial({ color: 0xfff0c4, emissive: 0xffd98a, emissiveIntensity: 0.28, roughness: 0.85, bumpMap: tex.paper, bumpScale: 0.8 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xffc23a, emissive: 0xff9d1c, emissiveIntensity: 0.45, roughness: 0.45, metalness: 0.3, bumpMap: tex.paper, bumpScale: 0.8 });
  const ink = new THREE.MeshStandardMaterial({ color: 0x3a2238, roughness: 0.9, bumpMap: tex.paper });
  const thread = new THREE.MeshStandardMaterial({ color: 0xe9d9b4, roughness: 1, bumpMap: tex.weave });
  const paperShape = crescent();
  const stringShape = new THREE.CylinderGeometry(0.012, 0.012, 1, 5).translate(0, 0.5, 0);
  const eye = new THREE.SphereGeometry(0.065, 10, 8);
  const smile = new THREE.TorusGeometry(0.11, 0.026, 5, 10, Math.PI * 0.9);

  const pool: Hung[] = [];
  for (let i = 0; i < POOL; i += 1) {
    const holder = new THREE.Group();
    const moon = new THREE.Group();
    const paper = new THREE.Mesh(paperShape, cream);
    paper.castShadow = true;
    moon.add(paper);
    const left = new THREE.Mesh(eye, ink);
    left.position.set(-0.36, 0.14, 0.08);
    const grin = new THREE.Mesh(smile, ink);
    grin.position.set(-0.32, -0.08, 0.075);
    grin.rotation.z = Math.PI * 1.02;
    moon.add(left, grin);
    const string = new THREE.Mesh(stringShape, thread);
    string.position.y = 0.55;
    holder.add(moon, string);
    holder.visible = false;
    group.add(holder);
    pool.push({ group: holder, moon, paper, string, showing: null, age: 0 });
  }

  return {
    group,
    update(dt, clock, moons, distance, hand) {
      for (const hung of pool) {
        const m = hung.showing;
        if (m && (!moons.includes(m) || distance - m.at > 3 || hung.age > 0.45)) { hung.showing = null; hung.group.visible = false; }
      }
      for (const m of moons) {
        if (m.at - distance > 58 || distance - m.at > 2.5 || m.state === 'taken') continue;
        if (pool.some((hung) => hung.showing === m)) continue;
        const free = pool.find((hung) => hung.showing === null);
        if (!free) break;
        free.showing = m;
        free.age = 0;
        free.paper.material = m.gold ? gold : cream;
        free.group.visible = true;
      }
      for (const hung of pool) {
        const m = hung.showing;
        if (!m) continue;
        const swing = Math.sin(clock * 1.7 + m.at) * 0.06;
        if (m.state === 'taken') {
          // Snatched: it follows the hand and shrinks into it, and the cut string springs up.
          hung.age += dt;
          const k = Math.min(1, hung.age / 0.4);
          hung.group.position.lerp(hand, Math.min(1, dt * 18));
          hung.moon.scale.setScalar(Math.max(0.01, 1 + Math.sin(k * Math.PI) * 0.7 - k) * m.size);
          hung.moon.rotation.y += dt * 16;
          hung.string.visible = false;
          continue;
        }
        // One that was missed is whisked up its string before it can fill the view.
        const gone = Math.max(0, distance - m.at - 0.5);
        hung.group.position.set(m.x + swing, m.y + gone * gone * 1.5, -(m.at - distance));
        hung.group.rotation.z = -swing * 0.6;
        const near = Math.max(0, 1 - Math.abs(m.at - distance) / 9);
        hung.moon.scale.setScalar(m.size * (1 + near * 0.16 * Math.abs(Math.sin(clock * 8))));
        hung.string.position.y = 0.55 * m.size;
        hung.moon.rotation.y = Math.sin(clock * 1.2 + m.at * 2) * 0.4;
        hung.string.visible = true;
        hung.string.scale.y = Math.max(0.1, CEILING - hung.group.position.y);
      }
    },
  };
}
