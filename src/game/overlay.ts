// What the game draws over the view: which way to lean, warnings, and the shouts that pop out of the action.
// Everything stays inside the part of the view the kit reports as free.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

export const CREAM = '#fff4d6';
export const GOLD = '#ffd35c';
export const RED = '#ff5a45';
export const GREEN = '#6cf08a';
const INK = '#2a0f1c';
const FACE = 'Rubik, ui-sans-serif, system-ui, sans-serif';

interface Shout { text: string; at: THREE.Vector3; age: number; long: number; size: number; colour: string }

export interface Cue {
  /** Which way to lean: x is right, y is forward. */
  x: number; y: number;
  /** 0 to 1: how badly. */
  strength: number;
  word: string;
}

export interface OverlayState {
  /** The rider's middle, in the world. */
  rider: THREE.Vector3;
  cue: Cue | null;
  /** Nana's head while she winds up, and how far along she is. */
  nana: THREE.Vector3 | null;
  wind: number;
  /** A candle in the way, close: hop it. */
  hop: THREE.Vector3 | null;
  /** The last few seconds, or null. */
  countdown: number | null;
  /** 0 to 1: the edge of the view reddens as the rider tips. */
  danger: number;
}

export class Overlay {
  private shouts: Shout[] = [];
  private kit: Kit;
  private camera: THREE.PerspectiveCamera;
  private spot = new THREE.Vector3();
  private clock = 0;

  constructor(kit: Kit, camera: THREE.PerspectiveCamera) {
    this.kit = kit;
    this.camera = camera;
  }

  shout(text: string, at: THREE.Vector3, colour: string, size = 1, long = 0.9): void {
    if (this.shouts.length > 5) this.shouts.shift();
    this.shouts.push({ text, at: at.clone(), age: 0, long, size, colour });
  }

  clear(): void {
    this.shouts = [];
    const canvas = this.kit.hud.canvas;
    canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
  }

  draw(dt: number, s: OverlayState): void {
    const g = this.kit.hud.canvas.getContext('2d');
    if (!g) return;
    this.clock += dt;
    const { width, height, free, shape } = this.kit.hud.layout();
    const calm = this.kit.reducedMotion;
    g.clearRect(0, 0, width, height);
    const unit = shape === 'wide' ? Math.min(34, Math.max(24, height / 24)) : shape === 'upright' ? 24 : 19;
    const box = { l: free.left + 14, t: free.top + 10, r: free.right - 14, b: free.bottom - 10 };

    if (s.danger > 0.02) {
      const edge = g.createRadialGradient(width / 2, height / 2, Math.min(width, height) * 0.42, width / 2, height / 2, Math.max(width, height) * 0.62);
      edge.addColorStop(0, 'rgba(255,60,40,0)');
      edge.addColorStop(1, `rgba(255,60,40,${(s.danger * 0.42).toFixed(3)})`);
      g.fillStyle = edge;
      g.fillRect(0, 0, width, height);
    }

    g.save();
    g.beginPath();
    g.rect(free.left, free.top, free.right - free.left, free.bottom - free.top);
    g.clip();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';

    if (s.countdown !== null) {
      const beat = calm ? 1 : 1 + 0.35 * (s.countdown - Math.floor(s.countdown));
      this.word(g, String(Math.ceil(s.countdown)), width / 2, box.t + unit * 1.5, unit * 2.1 * beat, CREAM, box);
    }
    if (s.nana && this.project(s.nana, width, height)) {
      const jump = calm ? 0 : Math.abs(Math.sin(this.clock * 14)) * unit * 0.3;
      this.word(g, '!', this.spot.x, this.spot.y - unit * 0.9 - jump, unit * (1.1 + s.wind * 0.9), RED, box);
    }
    if (s.hop && this.project(s.hop, width, height)) this.word(g, 'Hop!', this.spot.x, this.spot.y - unit, unit * 1.25, GREEN, box);
    if (s.cue && this.project(s.rider, width, height)) {
      const push = calm ? 0 : Math.abs(Math.sin(this.clock * 9)) * unit * 0.45;
      const away = unit * 3.6 + push;
      const x = Math.max(box.l + unit * 1.6, Math.min(box.r - unit * 1.6, this.spot.x + s.cue.x * away));
      const y = Math.max(box.t + unit * 1.6, Math.min(box.b - unit * 1.6, this.spot.y - s.cue.y * (away + unit * 2.4)));
      this.arrow(g, x, y, Math.atan2(-s.cue.y, s.cue.x), unit * (1.15 + s.cue.strength * 0.7), s.cue.strength > 0.6 ? RED : GOLD);
      if (s.cue.word) this.word(g, s.cue.word, x, y + unit * 1.9, unit * 0.95, CREAM, box);
    }
    for (const shout of this.shouts) {
      shout.age += dt;
      if (!this.project(shout.at, width, height)) continue;
      const k = shout.age / shout.long;
      const pop = calm ? 1 : k < 0.15 ? 0.4 + (k / 0.15) * 0.8 : 1.2 - Math.min(0.2, (k - 0.15) * 1.2);
      g.globalAlpha = Math.max(0, Math.min(1, (1 - k) * 3));
      this.word(g, shout.text, this.spot.x, this.spot.y - unit * (0.6 + k * 2.2), unit * shout.size * pop, shout.colour, box);
      g.globalAlpha = 1;
    }
    this.shouts = this.shouts.filter((shout) => shout.age < shout.long);
    g.restore();
  }

  private project(at: THREE.Vector3, width: number, height: number): boolean {
    this.spot.copy(at).project(this.camera);
    if (this.spot.z > 1) return false;
    this.spot.set((this.spot.x * 0.5 + 0.5) * width, (-this.spot.y * 0.5 + 0.5) * height, 0);
    return true;
  }

  /** One word, outlined, pushed back inside the box if it would stick out. */
  private word(g: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, colour: string, box: { l: number; t: number; r: number; b: number }): void {
    g.font = `800 ${Math.round(size)}px ${FACE}`;
    const half = Math.min((box.r - box.l) / 2, g.measureText(text).width / 2 + size * 0.12);
    const px = Math.max(box.l + half, Math.min(box.r - half, x));
    const py = Math.max(box.t + size * 0.55, Math.min(box.b - size * 0.55, y));
    g.lineWidth = Math.max(4, size * 0.24);
    g.strokeStyle = INK;
    g.strokeText(text, px, py);
    g.fillStyle = colour;
    g.fillText(text, px, py);
  }

  private arrow(g: CanvasRenderingContext2D, x: number, y: number, turn: number, r: number, colour: string): void {
    g.save();
    g.translate(x, y);
    g.rotate(turn);
    g.beginPath();
    g.moveTo(r, 0); g.lineTo(0, -r * 0.9); g.lineTo(0, -r * 0.4); g.lineTo(-r * 0.9, -r * 0.4);
    g.lineTo(-r * 0.9, r * 0.4); g.lineTo(0, r * 0.4); g.lineTo(0, r * 0.9); g.closePath();
    g.lineWidth = Math.max(5, r * 0.3);
    g.strokeStyle = INK;
    g.stroke();
    g.fillStyle = colour;
    g.fill();
    g.restore();
  }
}
