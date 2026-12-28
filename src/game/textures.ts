// Every surface in the ballroom is painted here when the game starts. Nothing is downloaded.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

/** A small repeatable random number generator, so the ballroom is the same every visit. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Paint = (g: CanvasRenderingContext2D, w: number, h: number) => void;

function painted(kit: Kit, w: number, h: number, color: boolean, paint: Paint): THREE.CanvasTexture {
  const canvas = kit.canvas2d(w, h);
  const g = canvas.getContext('2d');
  if (g) paint(g, w, h);
  const texture = new THREE.CanvasTexture(canvas);
  if (color) texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = kit.quality === 'low' ? 1 : 8;
  return texture;
}

export interface Textures {
  parquet: THREE.Texture;
  parquetBump: THREE.Texture;
  wallpaper: THREE.Texture;
  rug: THREE.Texture;
  weave: THREE.Texture;
  wax: THREE.Texture;
  waxGlow: THREE.Texture;
  paper: THREE.Texture;
  stripes: THREE.Texture;
  dots: THREE.Texture;
  velvet: THREE.Texture;
  night: THREE.Texture;
  glow: THREE.Texture;
  sign: THREE.Texture;
  placards: THREE.Texture;
}

// The name of the game, in stitches: every letter is five wide and seven tall.
const STITCHES = new Map<string, readonly string[]>([
  ['R', ['11110', '10001', '10001', '11110', '10100', '10010', '10001']],
  ['U', ['10001', '10001', '10001', '10001', '10001', '10001', '01110']],
  ['G', ['01110', '10001', '10000', '10111', '10001', '10001', '01110']],
  ['O', ['01110', '10001', '10001', '10001', '10001', '10001', '01110']],
  ['D', ['11110', '10001', '10001', '10001', '10001', '10001', '11110']],
  ['N', ['10001', '11001', '11001', '10101', '10011', '10011', '10001']],
  ['A', ['01110', '10001', '10001', '11111', '10001', '10001', '10001']],
  ['H', ['10001', '10001', '10001', '11111', '10001', '10001', '10001']],
  ['Y', ['10001', '10001', '01010', '00100', '00100', '00100', '00100']],
  ['I', ['11111', '00100', '00100', '00100', '00100', '00100', '11111']],
  ['K', ['10001', '10010', '10100', '11000', '10100', '10010', '10001']],
  ['F', ['11111', '10000', '10000', '11110', '10000', '10000', '10000']],
  ['1', ['00100', '01100', '00100', '00100', '00100', '00100', '01110']],
  ['0', ['01110', '10001', '10011', '10101', '11001', '10001', '01110']],
  ['E', ['11111', '10000', '10000', '11110', '10000', '10000', '11111']],
]);

/** Calls stitch with the top left corner of each cell of the word that is filled. */
function letters(word: string, x: number, y: number, cellW: number, cellH: number, stitch: (x: number, y: number) => void): void {
  for (let i = 0; i < word.length; i += 1) {
    const rows = STITCHES.get(word[i]);
    if (!rows) continue;
    for (let r = 0; r < rows.length; r += 1) for (let c = 0; c < 5; c += 1) if (rows[r][c] === '1') stitch(x + (i * 6 + c) * cellW, y + r * cellH);
  }
}

const RUG_RED = '#b3202e';
const RUG_BLUE = '#1f3563';
const RUG_CREAM = '#f3dfb4';
const RUG_GOLD = '#e2a13b';

function paintRug(g: CanvasRenderingContext2D, w: number, h: number): void {
  // The last strip at each end is fringe: threads with gaps between them, cut out by the material's alpha test.
  const fringe = h * 0.055;
  g.clearRect(0, 0, w, h);
  g.fillStyle = RUG_CREAM;
  for (let x = 2; x < w; x += 12) {
    g.fillRect(x, 0, 7, fringe + 2);
    g.fillRect(x, h - fringe - 2, 7, fringe + 2);
  }
  g.save();
  g.translate(0, fringe);
  const H = h - fringe * 2;
  g.fillStyle = RUG_BLUE;
  g.fillRect(0, 0, w, H);
  const band = (inset: number, colour: string) => { g.fillStyle = colour; g.fillRect(inset, inset, w - inset * 2, H - inset * 2); };
  band(12, RUG_GOLD);
  band(20, RUG_BLUE);
  // Border diamonds.
  const diamond = (x: number, y: number, r: number, colour: string) => {
    g.fillStyle = colour;
    g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.closePath(); g.fill();
  };
  for (let y = 48; y < H - 30; y += 44) for (const x of [46, w - 46]) { diamond(x, y, 19, RUG_RED); diamond(x, y, 9, RUG_CREAM); }
  for (let x = 90; x < w - 60; x += 44) for (const y of [46, H - 46]) { diamond(x, y, 19, RUG_RED); diamond(x, y, 9, RUG_CREAM); }
  band(72, RUG_GOLD);
  band(79, RUG_RED);
  // The field: stepped medallions.
  const cx = w / 2;
  const cy = H * 0.33;
  for (const [r, colour] of [[168, RUG_GOLD], [156, RUG_BLUE], [122, RUG_CREAM], [108, RUG_RED]] as ReadonlyArray<readonly [number, string]>) {
    g.fillStyle = colour;
    for (let step = 0; step < 6; step += 1) {
      const a = r * (1 - step / 6);
      const b = r * 1.45 * ((step + 1) / 6);
      g.fillRect(cx - a, cy - b, a * 2, b * 2);
    }
  }
  // A longhorn in the middle, because it thinks it is a bull.
  g.fillStyle = RUG_CREAM;
  g.beginPath(); g.moveTo(cx - 24, cy - 34); g.lineTo(cx + 24, cy - 34); g.lineTo(cx + 13, cy + 44); g.lineTo(cx - 13, cy + 44); g.closePath(); g.fill();
  g.strokeStyle = RUG_CREAM;
  g.lineWidth = 13;
  g.lineCap = 'round';
  g.beginPath(); g.moveTo(cx - 18, cy - 26); g.quadraticCurveTo(cx - 72, cy - 22, cx - 82, cy - 68); g.moveTo(cx + 18, cy - 26); g.quadraticCurveTo(cx + 72, cy - 22, cx + 82, cy - 68); g.stroke();
  diamond(cx - 12, cy - 12, 6, RUG_BLUE);
  diamond(cx + 12, cy - 12, 6, RUG_BLUE);
  for (const y of [130]) for (const x of [112, w - 112]) { diamond(x, y, 24, RUG_GOLD); diamond(x, y, 13, RUG_BLUE); }
  // The name, woven across the back where the camera looks. Tall stitches, because it is seen lying down.
  const from = H * 0.6;
  g.fillStyle = RUG_GOLD;
  g.fillRect(79, from - 10, w - 158, H - 79 - from + 10);
  g.fillStyle = RUG_BLUE;
  g.fillRect(79, from, w - 158, H - 79 - from);
  g.fillStyle = RUG_CREAM;
  letters('RUG', cx - 8.5 * 17, from + 12, 17, 13, (x, y) => g.fillRect(x, y, 17.5, 13.5));
  letters('RODEO', cx - 14.5 * 11.4, from + 116, 11.4, 15, (x, y) => g.fillRect(x, y, 12, 15.5));
  g.restore();
  // Pile: rows of slightly different thread.
  const rand = makeRng(5);
  for (let y = fringe; y < h - fringe; y += 3) {
    g.fillStyle = `rgba(${rand() < 0.5 ? '0,0,0' : '255,240,210'},${(rand() * 0.13).toFixed(3)})`;
    g.fillRect(0, y, w, 2);
  }
}

function paintParquet(g: CanvasRenderingContext2D, w: number, h: number, bump: boolean): void {
  // Herringbone, laid on a grid that repeats at the edges.
  const rand = makeRng(11);
  const unit = w / 8;
  g.fillStyle = bump ? '#222' : '#3a1d10';
  g.fillRect(0, 0, w, h);
  const plank = (x: number, y: number, pw: number, ph: number, tone: number, grain: number[]) => {
    for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) {
      if (x + ox > w || x + ox + pw < 0 || y + oy > h || y + oy + ph < 0) continue;
      if (bump) { const v = Math.round(150 + tone * 60); g.fillStyle = `rgb(${v},${v},${v})`; }
      else g.fillStyle = `hsl(${(22 + tone * 8).toFixed(1)},${(52 + tone * 8).toFixed(1)}%,${(25 + tone * 14).toFixed(1)}%)`;
      g.fillRect(x + ox + 1.5, y + oy + 1.5, pw - 3, ph - 3);
      g.fillStyle = bump ? 'rgba(0,0,0,.12)' : 'rgba(30,10,0,.14)';
      for (const at of grain) {
        if (pw > ph) g.fillRect(x + ox + 3, y + oy + at * ph, pw - 6, 1.4); else g.fillRect(x + ox + at * pw, y + oy + 3, 1.4, ph - 6);
      }
    }
  };
  for (let row = 0; row < 8; row += 1) {
    for (let k = 0; k < 2; k += 1) {
      const x = ((row + k * 4) % 8) * unit;
      const grain = () => [0.2 + rand() * 0.1, 0.45 + rand() * 0.1, 0.7 + rand() * 0.15];
      plank(x, row * unit, unit * 2, unit, rand(), grain());
      plank(x + unit * 2, row * unit, unit, unit * 2, rand(), grain());
    }
  }
}

export function paintTextures(kit: Kit): Textures {
  const damask: Paint = (g, w, h) => {
    g.fillStyle = '#4a1836';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#5f2145';
    for (let i = 0; i < 4; i += 1) if (i % 2 === 0) g.fillRect((i * w) / 4, 0, w / 4, h);
    const motif = (x: number, y: number, s: number) => {
      g.fillStyle = '#8f3f5d';
      for (let k = 0; k < 6; k += 1) {
        g.save(); g.translate(x, y); g.rotate((k / 6) * Math.PI * 2);
        g.beginPath(); g.ellipse(0, -s * 0.55, s * 0.17, s * 0.4, 0, 0, Math.PI * 2); g.fill();
        g.restore();
      }
      g.fillStyle = '#c98a4a';
      g.beginPath(); g.arc(x, y, s * 0.16, 0, Math.PI * 2); g.fill();
    };
    motif(w * 0.125, h * 0.25, w * 0.12); motif(w * 0.625, h * 0.25, w * 0.12);
    motif(w * 0.375, h * 0.75, w * 0.12); motif(w * 0.875, h * 0.75, w * 0.12);
  };
  const speckle = (base: number, spread: number, seed: number): Paint => (g, w, h) => {
    const rand = makeRng(seed);
    const image = g.createImageData(w, h);
    for (let i = 0; i < w * h; i += 1) {
      const v = base + (rand() - 0.5) * spread;
      image.data[i * 4] = v; image.data[i * 4 + 1] = v; image.data[i * 4 + 2] = v; image.data[i * 4 + 3] = 255;
    }
    g.putImageData(image, 0, 0);
  };
  return {
    parquet: painted(kit, 512, 512, true, (g, w, h) => paintParquet(g, w, h, false)),
    parquetBump: painted(kit, 512, 512, false, (g, w, h) => paintParquet(g, w, h, true)),
    wallpaper: painted(kit, 512, 256, true, damask),
    rug: painted(kit, 512, 896, true, paintRug),
    weave: painted(kit, 128, 128, false, (g, w, h) => {
      g.fillStyle = '#777';
      g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) {
        g.fillStyle = ((x + y) / 8) % 2 === 0 ? '#c8c8c8' : '#4c4c4c';
        g.fillRect(x + 1, y + 1, 6, 6);
      }
    }),
    wax: painted(kit, 256, 256, false, (g, w, h) => {
      // Runs of dripped wax, as relief.
      const rand = makeRng(23);
      g.fillStyle = '#666';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i += 1) {
        const x = rand() * w;
        const y = rand() * h;
        const r = 4 + rand() * 7;
        const long = 40 + rand() * 120;
        for (const ox of [-w, 0, w]) for (const oy of [0, h]) {
          const run = g.createLinearGradient(x + ox - r, 0, x + ox + r, 0);
          run.addColorStop(0, 'rgba(110,110,110,0)');
          run.addColorStop(0.5, 'rgba(225,225,225,.8)');
          run.addColorStop(1, 'rgba(110,110,110,0)');
          g.fillStyle = run;
          g.fillRect(x + ox - r, y + oy - long, r * 2, long);
        }
      }
    }),
    // How far the flame's light soaks down through the wax.
    waxGlow: painted(kit, 8, 256, false, (g, w, h) => {
      const fade = g.createLinearGradient(0, 0, 0, h);
      fade.addColorStop(0, '#ffffff');
      fade.addColorStop(0.12, '#a8a8a8');
      fade.addColorStop(0.4, '#4a4a4a');
      fade.addColorStop(1, '#242424');
      g.fillStyle = fade;
      g.fillRect(0, 0, w, h);
    }),
    paper: painted(kit, 128, 128, false, speckle(190, 90, 31)),
    stripes: painted(kit, 64, 64, true, (g, w, h) => {
      g.fillStyle = '#f4ecd9';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#4b82c4';
      for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 7, h);
    }),
    dots: painted(kit, 128, 128, true, (g, w, h) => {
      g.fillStyle = '#8a63b8';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#f7e6ff';
      for (const [x, y] of [[32, 32], [96, 96]] as ReadonlyArray<readonly [number, number]>) { g.beginPath(); g.arc(x, y, 13, 0, Math.PI * 2); g.fill(); }
    }),
    velvet: painted(kit, 256, 64, false, (g, w, h) => {
      for (let x = 0; x < w; x += 1) {
        const v = Math.round(130 + Math.sin((x / w) * Math.PI * 16) * 90 + Math.sin((x / w) * Math.PI * 6) * 30);
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(x, 0, 1, h);
      }
    }),
    night: painted(kit, 128, 256, true, (g, w, h) => {
      const sky = g.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#0d1c4a');
      sky.addColorStop(1, '#3d4f9a');
      g.fillStyle = sky;
      g.fillRect(0, 0, w, h);
      const rand = makeRng(77);
      g.fillStyle = '#dfe8ff';
      for (let i = 0; i < 42; i += 1) g.fillRect(rand() * w, rand() * h * 0.8, 1.6, 1.6);
      g.fillStyle = '#c99a4c';
      for (const x of [0, w / 2 - 3, w - 6]) g.fillRect(x, 0, 6, h);
      for (let y = 0; y < h; y += 50) g.fillRect(0, y, w, 5);
    }),
    // The name again, in light bulbs on a red board.
    sign: painted(kit, 1024, 192, true, (g, w, h) => {
      g.fillStyle = '#e0a744';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#5a0f1e';
      g.fillRect(9, 9, w - 18, h - 18);
      const cell = 18;
      letters('RUG RODEO', (w - 53 * cell) / 2, (h - 7 * cell) / 2, cell, cell, (x, y) => {
        g.fillStyle = '#b5631d';
        g.beginPath(); g.arc(x + cell / 2, y + cell / 2, 9.4, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#fff0b8';
        g.beginPath(); g.arc(x + cell / 2, y + cell / 2, 7.6, 0, Math.PI * 2); g.fill();
      });
    }),
    // What the crowd thinks, four cards one above the other, in the same stitches as the rug.
    placards: painted(kit, 512, 1024, true, (g, w, h) => {
      const cards: ReadonlyArray<readonly [string, string, string]> = [['GO NANA', '#fff4d6', '#b3202e'], ['HER RUG', '#ffd35c', '#2a0f1c'], ['YOINK', '#fff4d6', '#1c6b34'], ['OOF 10', '#ffb7d3', '#2a0f1c']];
      cards.forEach(([word, card, ink], i) => {
        const top = (i * h) / cards.length;
        const tall = h / cards.length;
        const cell = Math.min(15, (w - 60) / (word.length * 6 - 1));
        g.fillStyle = ink;
        g.fillRect(0, top, w, tall);
        g.fillStyle = card;
        g.fillRect(12, top + 12, w - 24, tall - 24);
        g.fillStyle = ink;
        letters(word, (w - (word.length * 6 - 1) * cell) / 2, top + (tall - 7 * cell * 1.5) / 2, cell, cell * 1.5, (x, y) => g.fillRect(x, y, cell + 0.5, cell * 1.5 + 0.5));
      });
    }),
    glow: painted(kit, 128, 128, true, (g, w, h) => {
      const halo = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      halo.addColorStop(0, 'rgba(255,255,255,1)');
      halo.addColorStop(0.3, 'rgba(255,255,255,.35)');
      halo.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = halo;
      g.fillRect(0, 0, w, h);
    }),
  };
}

/** What every shiny thing in the ballroom reflects: warm dark, with green and red candlelight either side. */
export function reflections(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const blob = (x: number, y: number, z: number, radius: number, r: number, g: number, b: number, side: THREE.Side = THREE.FrontSide) => {
    const material = new THREE.MeshBasicMaterial({ side });
    material.color.setRGB(r, g, b);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 16, 10), material);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  blob(0, 0, 0, 30, 0.13, 0.07, 0.1, THREE.BackSide);
  blob(-13, 6, -4, 3, 1.2, 8, 2);
  blob(13, 6, 4, 3, 9, 1.6, 1);
  blob(0, 16, 0, 4, 7, 5, 3);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const texture = generator.fromScene(scene, 0.05).texture;
  generator.dispose();
  return texture;
}
