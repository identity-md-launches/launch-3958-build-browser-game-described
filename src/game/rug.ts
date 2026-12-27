// The bull. One sheet of cloth bent every frame: ripples run down it, it bucks, and its front edge
// follows Nana's fists.
import * as THREE from 'three';
import type { Textures } from './textures';

export const RUG_LENGTH = 5.2;
const RUG_WIDTH = 2.5;
const ACROSS = 10;
const ALONG = 34;
/** The front edge is this far ahead of the rider's feet. */
const FRONT = 3.0;

export interface RugPose {
  x: number;
  /** Ahead (negative) or behind of where it is ridden. */
  z: number;
  /** Nana's hands, across and up. */
  handX: number;
  handY: number;
  buck: number;
  /** How hard it is being hauled, 0 to 1. */
  taut: number;
  /** How far it leans into a turn. */
  bank: number;
  speed: number;
}

export interface Rug {
  mesh: THREE.Mesh;
  pose(clock: number, p: RugPose): void;
  /** The height of the cloth under the rider's feet at the last pose. */
  underfoot(): number;
}

export function buildRug(tex: Textures): Rug {
  const geometry = new THREE.PlaneGeometry(RUG_WIDTH, RUG_LENGTH, ACROSS, ALONG);
  const material = new THREE.MeshStandardMaterial({ map: tex.rug, bumpMap: tex.weave, bumpScale: 0.6, roughness: 0.95, side: THREE.DoubleSide, alphaTest: 0.5 });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  const position = geometry.attributes.position;
  let foot = 0.15;

  const height = (along: number, side: number, clock: number, p: RugPose): number => {
    const front = Math.pow(Math.max(0, 1 - along / 0.42), 1.7);
    const travel = clock * (5 + p.speed * 0.55);
    const loose = (1 - p.taut * 0.75) * Math.min(1, p.speed / 5);
    const ripple = Math.sin(along * 11 - travel) * 0.085 * loose + Math.sin(along * 17 - travel * 1.3 + side * 1.4) * 0.03 * loose;
    const hump = Math.exp(-Math.pow((along - 0.62) / 0.16, 2)) * p.buck * 0.42;
    const tail = Math.pow(Math.max(0, along - 0.72) / 0.28, 2) * (0.1 + p.buck * 0.55 + Math.sin(travel * 0.9) * 0.08) * Math.min(1, p.speed / 5);
    return Math.max(0.035, 0.13 * Math.min(1, p.speed / 4 + 0.3) + ripple + hump + tail) + front * p.handY - side * p.bank * 0.16 * (1 - front);
  };

  return {
    mesh,
    underfoot: () => foot,
    pose(clock, p) {
      let i = 0;
      for (let row = 0; row <= ALONG; row += 1) {
        const along = row / ALONG;
        const pull = Math.pow(1 - along, 2.2);
        for (let col = 0; col <= ACROSS; col += 1) {
          const side = (col / ACROSS) * 2 - 1;
          // Gathered in at the front, where two small fists hold it.
          const gather = 1 - 0.55 * Math.pow(Math.max(0, 1 - along / 0.3), 1.6);
          position.setXYZ(
            i,
            (side * RUG_WIDTH * gather) / 2 + p.x + (p.handX - p.x) * pull,
            Math.max(0.03, height(along, side, clock, p) + side * side * 0.05 * (1 - p.taut)),
            p.z - FRONT + along * RUG_LENGTH,
          );
          i += 1;
        }
      }
      position.needsUpdate = true;
      geometry.computeVertexNormals();
      foot = height(FRONT / RUG_LENGTH, 0, clock, p);
    },
  };
}
