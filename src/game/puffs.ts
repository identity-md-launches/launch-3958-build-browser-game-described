// Dust, smoke, sparks, wax drops and confetti: one pool of soft round points.
import * as THREE from 'three';

export interface Puff {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  life: number; size: number;
  r: number; g: number; b: number;
  /** How fast it falls. Smoke is below zero. */
  weight?: number;
  /** How much it grows over its life. */
  grow?: number;
}

const VERTEX = `
attribute float aSize; attribute vec4 aTint; varying vec4 vTint; uniform float uScale;
void main() { vTint = aTint; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; vTint.a *= smoothstep(1.5, 5.0, -p.z); gl_PointSize = aSize * uScale / max(0.1, -p.z); }`;
const FRAGMENT = `
varying vec4 vTint;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0; float a = vTint.a * (1.0 - smoothstep(0.55, 1.0, d)); if (a < 0.01) discard;
  gl_FragColor = vec4(vTint.rgb, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class Puffs {
  readonly points: THREE.Points;
  private live: Array<Puff & { age: number }> = [];
  private geometry = new THREE.BufferGeometry();
  private spots: THREE.BufferAttribute;
  private sizes: THREE.BufferAttribute;
  private tints: THREE.BufferAttribute;
  private uniforms = { uScale: { value: 600 } };
  private most: number;

  constructor(most: number) {
    this.most = most;
    this.spots = new THREE.BufferAttribute(new Float32Array(most * 3), 3);
    this.sizes = new THREE.BufferAttribute(new Float32Array(most), 1);
    this.tints = new THREE.BufferAttribute(new Float32Array(most * 4), 4);
    this.geometry.setAttribute('position', this.spots);
    this.geometry.setAttribute('aSize', this.sizes);
    this.geometry.setAttribute('aTint', this.tints);
    const material = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false });
    this.points = new THREE.Points(this.geometry, material);
    this.points.frustumCulled = false;
  }

  emit(puff: Puff): void {
    if (this.live.length >= this.most) this.live.shift();
    this.live.push({ ...puff, age: 0 });
  }

  /** count pieces thrown out from one place. */
  burst(count: number, from: { x: number; y: number; z: number }, force: number, look: { r: number; g: number; b: number; size: number; life: number; weight?: number; grow?: number; up?: number }): void {
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const s = force * (0.3 + Math.random() * 0.7);
      this.emit({
        x: from.x, y: from.y, z: from.z,
        vx: Math.cos(a) * s, vy: (look.up ?? 1) * force * (0.2 + Math.random() * 0.8), vz: Math.sin(a) * s,
        life: look.life * (0.6 + Math.random() * 0.6), size: look.size * (0.6 + Math.random() * 0.8),
        r: look.r, g: look.g, b: look.b, weight: look.weight, grow: look.grow,
      });
    }
  }

  clear(): void { this.live = []; }

  /** roll is how far the ballroom floor moved toward the camera this frame: puffs are left behind with it. */
  update(dt: number, roll: number, viewHeight: number, fov: number): void {
    this.uniforms.uScale.value = viewHeight / (2 * Math.tan((fov * Math.PI) / 360));
    const keep: Array<Puff & { age: number }> = [];
    for (const p of this.live) {
      p.age += dt;
      if (p.age >= p.life) continue;
      p.vy -= (p.weight ?? 0) * dt;
      const drag = Math.exp(-dt * 1.4);
      p.vx *= drag;
      p.vz *= drag;
      p.x += p.vx * dt;
      p.y = Math.max(0.04, p.y + p.vy * dt);
      p.z += p.vz * dt + roll;
      const i = keep.length;
      const left = 1 - p.age / p.life;
      this.spots.setXYZ(i, p.x, p.y, p.z);
      this.sizes.setX(i, p.size * (1 + (p.grow ?? 0) * (1 - left)));
      this.tints.setXYZW(i, p.r, p.g, p.b, Math.min(1, left * 1.6) * (p.grow ? 0.45 : 1));
      keep.push(p);
    }
    this.live = keep;
    this.geometry.setDrawRange(0, keep.length);
    this.spots.needsUpdate = true;
    this.sizes.needsUpdate = true;
    this.tints.needsUpdate = true;
  }
}
