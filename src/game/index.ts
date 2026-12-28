// Rug Rodeo: ride a living room rug like a rodeo bull while Nana tries to get it back.
//
// This file is the round: it runs the ride, tells the ballroom, the rider, Nana, the sound and the overlay
// what happened, moves the camera and ends the round. The joke is that Nana keeps getting help: the acts are
// in rules.ts and the people who come are in crew.ts. The rules and numbers are in rules.ts, the ride
// itself (balance, pulls, moons, candles) in ride.ts, the room in hall.ts, the two people in people.ts,
// the rug in rug.ts, the moons in moons.ts, dust and confetti in puffs.ts, textures in textures.ts, sound
// in sound.ts and the drawing over the view in overlay.ts.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { buildCrew, GIANT_AHEAD } from './crew';
import { buildHall } from './hall';
import { buildMoons } from './moons';
import { CREAM, GOLD, GREEN, Overlay, RED, type Cue } from './overlay';
import { buildNana, buildRider } from './people';
import { Puffs } from './puffs';
import { Ride, type FallCause, type RideEvents } from './ride';
import { buildRug } from './rug';
import { ACTS, FALL_SCENE, NANA_AHEAD, MAX_COMBO, RUG_HALF, ROUND, SPEED_END, SPEED_START, WIN_SCENE, nextRank, rankFor } from './rules';
import { createSound } from './sound';
import { paintTextures, reflections } from './textures';

const REASONS: Record<FallCause, string> = {
  pull: 'Nana pulled the rug out from under you. She has it back.',
  candle: 'You hit a candle at full carpet. The candle is fine.',
  lean: 'You leaned until there was no more rug to lean on.',
  buck: 'The rug bucked and you did not buck back.',
};

/** What it says across the view when the rider goes. */
const EXITS: Record<FallCause, string> = { pull: 'RUGGED!', candle: 'WAXED!', lean: 'TOO MUCH LEAN!', buck: 'BUCKED OFF!' };
/** How long each act shouts "Yoink": more of them, more o. */
const GROANS: readonly string[] = ['Heave...', 'Heeave...', 'Heeeave...', 'HEEEAVE...', 'HEEEEAVE...'];
const YOINKS: readonly string[] = ['Yoink!', 'Yoooink!', 'YOOOINK!', 'YOOOOOINK!', 'YOOOOOOOINK!'];

const clamp = (value: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, value));

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1d0b1a);
  scene.fog = new THREE.Fog(0x1d0b1a, 26, 84);
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.4;
  const camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.1, 140);
  kit.renderer.toneMappingExposure = 0.95;

  const tex = paintTextures(kit);
  const hall = buildHall(kit, tex);
  const rug = buildRug(tex);
  const rider = buildRider(tex);
  const nana = buildNana(tex);
  const moons = buildMoons(tex);
  const puffs = new Puffs(kit.quality === 'low' ? 160 : 420);
  scene.add(hall.group, rug.mesh, rider.group, nana.group, moons.group, puffs.points);

  scene.add(new THREE.HemisphereLight(0xffe2c4, 0x5a2a30, 0.55));
  const key = new THREE.DirectionalLight(0xffe3bd, 1.75);
  key.castShadow = true;
  const shadowSize = kit.quality === 'high' ? 2048 : 1024;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  key.shadow.camera.left = -10;
  key.shadow.camera.right = 10;
  key.shadow.camera.top = 12;
  key.shadow.camera.bottom = -20;
  key.shadow.camera.far = 40;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  key.position.set(3.5, 15, 7);
  key.target.position.set(0, 0, -4);
  scene.add(key, key.target);

  // One lamp that jumps to wherever something just happened, and dies away.
  const pop = new THREE.PointLight(0xffffff, 0, 15, 1.2);
  scene.add(pop);
  let popLeft = 0;
  let flash = 0;
  const light = (hex: number, x: number, y: number, z: number, power: number) => {
    if (attract || power < popLeft) return;
    pop.color.setHex(hex);
    pop.position.set(x, y, z);
    popLeft = kit.reducedMotion ? power * 0.25 : power;
  };

  const sound = createSound(kit);
  const overlay = new Overlay(kit, camera);
  const view = new THREE.Vector2();
  const middle = new THREE.Vector3();
  const spot = new THREE.Vector3();
  const moonAt = new THREE.Vector3();
  const aim = new THREE.Vector3(0, 1.7, -4);
  const lookAt = new THREE.Vector3();
  const nanaHead = new THREE.Vector3();
  const hopAt = new THREE.Vector3();

  let clock = 0;
  /** The title screen's ride: it plays itself and nothing counts. */
  let attract = true;
  let ended = false;
  let steer = 0;
  let steerY = 0;
  let cheer = 0;
  let shake = 0;
  let slide = 0;
  let slideSpeed = 0;
  let skidded = false;
  let lastTick = 0;
  let snap = true;
  let toldHow = false;
  let toldMoon = false;
  let lastRank = '';
  let nextYelp = 0;
  let nextSteam = 0;
  let bucks = 0;

  /** The bare floor behind the rug: words there cover nobody's face. */
  const tail = (): THREE.Vector3 => spot.set(ride.x, 0.1, 2.5);
  const caption = (text: string, colour: string, long?: number, apart?: boolean) => { if (!attract) overlay.caption(text, colour, long, apart); };
  const jolt = (amount: number) => { if (!attract) shake = Math.max(shake, amount); };
  const say = (text: string, at: THREE.Vector3, colour: string, size?: number, long?: number) => { if (!attract) overlay.shout(text, at, colour, size, long); };
  const mutter = (text: string, at: THREE.Vector3, colour: string, size?: number, long?: number) => { if (!attract) overlay.chatter(text, at, colour, size, long); };
  const play: typeof sound.play = (name) => { if (!attract) sound.play(name); };
  const dust = (count: number, x: number, z: number, force: number) => puffs.burst(count, { x, y: 0.15, z }, force, { r: 0.78, g: 0.68, b: 0.6, size: 0.4, life: 0.8, grow: 1.8, up: 0.5 });

  const crew = buildCrew(tex, (kind, x, z) => {
    if (kind === 'step') { play('step'); jolt(0.09); dust(3, x, z + 2, 2); mutter('Stomp', spot.set(x + 2.6, 0.6, z + 3), CREAM, 0.85, 0.45); return; }
    play('quake');
    jolt(0.75);
    flash = 1;
    cheer = 1;
    for (let i = 0; i < 6; i += 1) dust(6, x - 5 + i * 2, z + 2, 5);
  });
  scene.add(crew.group);

  const events: RideEvents = {
    act(index) {
      if (attract) return;
      play('join');
      if (index === 3) play('moo');
      caption(ACTS[index].caption, index === 4 ? RED : GOLD, 1.9, index === 4);
      cheer = 1;
      flash = Math.max(flash, 0.6);
    },
    held(points) {
      play('held');
      puffs.burst(8, spot.set(ride.x, 2.3, 0), 2.6, { r: 1.6, g: 1.3, b: 0.7, size: 0.11, life: 0.6, weight: 5 });
      say(`Held on! +${points}`, tail(), CREAM, 1.1);
      light(0xffe2a8, ride.x, 2, 0.5, 26);
      cheer = Math.max(cheer, 0.6);
    },
    saved() { play('saved'); puffs.burst(16, spot.set(ride.x, 2, 0), 3.4, { r: 0.5, g: 1.7, b: 0.7, size: 0.13, life: 0.7, weight: 5 }); say('Saved it!', tail(), GREEN, 1.5); light(0x9dffb0, ride.x, 2.2, 0.6, 40); cheer = 1; },
    windUp() { play('windUp'); },
    yank(side, power, dodged) {
      play(dodged ? 'dodge' : 'yank');
      dust(12, ride.x, 1.6, 2.4 + power);
      say(dodged ? 'Rug dodged!' : YOINKS[ride.act], dodged ? tail() : nana.head, dodged ? GREEN : RED, dodged ? 1.5 : 1.4 + ride.act * 0.14, 1);
      light(dodged ? 0x9dffb0 : 0xff6a4a, ride.x, 1.6, -2.4, 34 + ride.act * 12);
      flash = Math.max(flash, 0.2 + ride.act * 0.12);
      cheer = Math.max(cheer, dodged ? 1 : 0.45);
      jolt(0.1 + power * 0.05 + ride.act * 0.05);
      if (!attract) overlay.streak(0.9 + ride.act * 0.18);
    },
    grab(moon, points) {
      if (!attract) sound.grab(ride.combo, moon.gold);
      moonAt.set(moon.x, moon.y, 0);
      puffs.burst(moon.gold ? 26 : 14, moonAt, moon.gold ? 4.5 : 3.2, { r: 1.7, g: moon.gold ? 1.1 : 1.45, b: moon.gold ? 0.25 : 0.8, size: 0.13, life: 0.7, weight: 5 });
      say(ride.combo > 1 ? `+${points} x${ride.combo}` : `+${points}`, moonAt, moon.gold ? GOLD : CREAM, moon.gold ? 1.6 : 1 + ride.combo * 0.07);
      cheer = Math.max(cheer, 0.3 + ride.combo * 0.12);
      light(moon.gold ? 0xffb02e : 0xffedb0, moon.x, moon.y - 0.4, 0.6, 24 + ride.combo * 7);
      if (ride.combo === MAX_COMBO && !toldMoon) { toldMoon = true; caption('TO THE MOON!', GOLD, 1.3); }
    },
    miss(hadCombo) {
      if (!hadCombo) { play('whisk'); return; }
      play('miss');
      say('Streak lost', spot.set(clamp(ride.x + 1.6, -4, 4), 2.6, 0), CREAM, 1.05);
    },
    hop() { play('hop'); dust(6, ride.x, 0.4, 1.8); mutter('Boing!', tail(), GREEN, 1.15); },
    land() { play('land'); dust(9, ride.x, 0.3, 2.6); mutter('Flump', tail(), CREAM); jolt(0.05); },
    buck() { play('buck'); dust(5, ride.x, 1.8, 2); bucks += 1; if (bucks % 3 === 1) mutter('Buck!', tail(), CREAM); if (ride.act > 1) jolt(0.04 + ride.act * 0.02); },
    creak(candle) { play('creak'); say('TIMBER!', spot.set(candle.side * 3.6, 4.2, Math.min(-6, ride.distance - candle.at)), candle.side < 0 ? GREEN : RED, 1.5, 1.1); },
    thud(candle) {
      play('thud');
      const z = ride.distance - candle.at;
      for (let i = 0; i < 5; i += 1) dust(4, candle.side * (6 - i * 1.5), z, 2.6);
      mutter('THUD!', spot.set(candle.side * 2.6, 1.2, z), CREAM, 1.3, 0.7);
      spot.set(candle.side * -0.1, 0.5, z);
      puffs.burst(16, spot, 3.4, { r: 2.6, g: 1.2, b: 0.35, size: 0.14, life: 0.8, weight: 6 });
      jolt(0.16 + ride.act * 0.03);
      light(candle.side < 0 ? 0x6cff8a : 0xff6048, 0, 1.4, z, 46);
    },
    bump(candle) {
      play('bump');
      const green = candle.side < 0;
      spot.set(ride.x, 0.5, -0.4);
      puffs.burst(22, spot, 4.4, { r: green ? 0.15 : 0.9, g: green ? 0.75 : 0.14, b: green ? 0.25 : 0.12, size: 0.17, life: 0.9, weight: 11 });
      say('Ow! Wax!', tail(), RED, 1.5);
      cheer = Math.max(cheer, 0.6);
      jolt(0.34);
      light(green ? 0x6cff8a : 0xff6048, ride.x, 1, 0.5, 38);
    },
    cleared(points) { play('clear'); puffs.burst(14, spot.set(ride.x, 0.6, 0.4), 3.2, { r: 0.5, g: 1.7, b: 0.7, size: 0.12, life: 0.7, weight: 5 }); say(`+${points} hop`, tail(), GREEN, 1.15); light(0x9dffb0, ride.x, 1, 0.5, 24); cheer = Math.max(cheer, 0.7); },
    fell(cause) {
      play('fall');
      overlay.hush();
      caption(EXITS[cause], RED, 1.6);
      flash = Math.max(flash, 0.5);
      jolt(0.3);
      slide = 0;
      slideSpeed = clamp(ride.tiltX * 3.2, -3, 3);
      skidded = false;
      cheer = 1;
    },
    won() {
      play('win');
      caption('YEE HAW!', GOLD, 1.9);
      flash = 1;
      cheer = 1;
      for (let i = 0; i < 110; i += 1) {
        const [r, g, b] = [[0.9, 0.18, 0.16], [0.16, 0.75, 0.3], [1, 0.72, 0.2], [1, 0.95, 0.8]][i % 4];
        puffs.emit({ x: ride.x + (Math.random() - 0.5) * 7, y: 5 + Math.random() * 3, z: -5 + Math.random() * 8, vx: (Math.random() - 0.5) * 2, vy: 1, vz: 0, life: 2.6 + Math.random(), size: 0.16, r, g, b, weight: 1.6 });
      }
    },
  };
  const ride = new Ride(events);

  /** Which way to lean now, if the rider needs telling. */
  const cueNow = (): Cue | null => {
    const early = ride.time < 7;
    if (ride.phase !== 'ride') return null;
    if (Math.abs(ride.tiltX) > 0.4 && Math.abs(ride.tiltX) >= Math.abs(ride.tiltZ)) return { x: -Math.sign(ride.tiltX), y: 0, strength: Math.abs(ride.tiltX), word: early ? 'Lean!' : '' };
    if (ride.tiltZ > 0.45) return { x: 0, y: 1, strength: ride.tiltZ, word: 'Forward!' };
    if (ride.pullWind > 0) return ride.pullSide === 0 ? { x: 0, y: 1, strength: 0.4, word: 'Forward!' } : { x: ride.pullSide, y: 0, strength: 0.4, word: early ? 'Lean!' : '' };
    return null;
  };

  const placeCamera = (dt: number) => {
    const upright = camera.aspect < 0.8;
    const x = ride.x + slide;
    // The faster it goes, the wider the view.
    const hurry = ride.phase === 'ride' && !kit.reducedMotion ? clamp((ride.speed - SPEED_START) / (SPEED_END - SPEED_START), 0, 1) * 11 + Math.min(1, ride.surge / 2.5) * ride.act * 0.9 : ride.phase === 'ride' ? 5 : 0;
    const sideways = kit.hud.layout().shape === 'short';
    const wantFov = attract ? (upright ? 98 : sideways ? 80 : 70) : (upright ? 60 : 51) + hurry;
    if (Math.abs(camera.fov - wantFov) > 0.01) { camera.fov = snap ? wantFov : camera.fov + (wantFov - camera.fov) * (1 - Math.exp(-dt * 6)); camera.updateProjectionMatrix(); }
    if (attract) {
      // The poster: from the side, so both faces and the rug stretched between them are in the picture.
      const drift = kit.reducedMotion ? 0 : Math.sin(clock * 0.35) * 0.5;
      if (upright) { middle.set(6.5, 2.1, -2.25 + drift * 0.3); spot.set(0, -3.9, -1.85); } else {
        // On its side a phone gives more of its width to the panel, so the two of them move over.
        const over = sideways ? 1.75 : 0;
        middle.set(6.6, 1.9, -1 + drift * 0.4);
        spot.set(0, 1.3, 1.35 + over + drift * 0.4);
      }
    } else if (ride.phase === 'fallen') {
      // Upright, the end panel fills the middle of the view, so he sits in the clear strip under it.
      const near = Math.min(1, ride.after / 1.1);
      middle.set(x * 0.9, 5 - near * 2.9, (upright ? 9.8 : 7.3) - near * (upright ? 0.8 : 0.6));
      spot.set(x - (upright ? 0 : near * 1.9), 1.1 + near * (upright ? 3.35 : 0.15), -4 + near * 3.5);
    } else if (ride.phase === 'won') {
      const near = Math.min(1, ride.after / 1.4);
      middle.set(x * 0.9, 5 - near * 2.4, (upright ? 9.8 : 7.3) - near * 0.9);
      spot.set(x - (upright ? 0 : near * 1.9), 1.1 + near * (upright ? 4.2 : 0.5), -4 + near * 2.5);
    } else {
      // Up a little with each act, to see over the longer line.
      middle.set(x * (upright ? 0.82 : 0.6), (upright ? 6.3 : 5) + ride.act * 0.3, upright ? 9.8 : 7.3);
      spot.set(x * (upright ? 0.86 : 0.7), 1.1 + ride.act * 0.22 + (ride.act === 4 ? 0.7 : 0), -4);
    }
    const ease = snap ? 1 : 1 - Math.exp(-dt * (ride.phase === 'ride' ? 9 : 5));
    snap = false;
    camera.position.lerp(middle, ease);
    aim.lerp(spot, ease);
    lookAt.copy(aim);
    if (kit.reducedMotion) shake = 0;
    if (shake > 0.002) {
      camera.position.x += Math.sin(clock * 71) * shake * 0.5;
      camera.position.y += Math.sin(clock * 83 + 1) * shake * 0.5;
      shake *= Math.exp(-dt * 7);
    }
    camera.lookAt(lookAt);
    if (!kit.reducedMotion && !attract && ride.phase === 'ride') camera.rotateZ(ride.tiltX * (0.05 + ride.act * 0.012));
  };

  /** Everything that is drawn, brought up to where the ride is. */
  const show = (dt: number, roll: number) => {
    clock += dt;
    const floor = attract || ride.phase !== 'ride' ? 0.05 : 0.05 + ride.act * 0.09;
    cheer = Math.max(floor, cheer * Math.exp(-dt * (ride.phase === 'ride' ? 1.9 : 0.45)));
    const mode = ride.phase;
    const rush = clamp(ride.speed / SPEED_END, 0, 1);
    flash *= Math.exp(-dt * 5);
    if (kit.reducedMotion || attract) flash = 0;
    popLeft *= Math.exp(-dt * 8);
    if (!attract && mode === 'ride') {
      // Nearly off: he says so, and so does the crowd.
      if (ride.tilt > 0.74 && clock > nextYelp) {
        nextYelp = clock + 2.4;
        play('yelp');
        say('WHOA!', rider.head, GOLD, 1.35, 0.8);
        cheer = Math.max(cheer, 0.7);
      }
      // Nana boils over as she winds up.
      if (ride.pullWind > 0.25 && clock > nextSteam) {
        nextSteam = clock + (kit.quality === 'low' ? 0.09 : 0.045);
        const ear = Math.random() < 0.5 ? -1 : 1;
        puffs.emit({ x: nana.head.x + ear * 0.35, y: nana.head.y + 0.05, z: nana.head.z, vx: ear * (2.2 + Math.random()), vy: 0.9, vz: 0, life: 0.45, size: 0.2, r: 0.95, g: 0.93, b: 0.92, grow: 2 });
      }
    }
    pop.intensity = popLeft;
    /** People on the rope jump the candles that have come down in their way. */
    const hopOver = (z: number): number => {
      let high = 0;
      for (const candle of ride.candles) {
        const gap = Math.abs(ride.distance - candle.at - z);
        if (candle.fall > 0.45 && gap < 2.4) high = Math.max(high, 1.25 * (1 - (gap / 2.4) * (gap / 2.4)));
      }
      return attract ? 0 : high;
    };
    nana.pose(dt, { hop: hopOver(-NANA_AHEAD), clock, x: ride.x, side: ride.pullSide, wind: ride.pullWind, heave: Math.min(1.4, ride.surge * 0.75), speed: mode === 'won' ? ride.speed : ride.speed + ride.after * 3, mode, after: ride.after });
    crew.pose(dt, { clock, nanaX: nana.fists.x, carried: nana.carried, side: ride.pullSide, wind: ride.pullWind, heave: Math.min(1.2, ride.surge * 0.6), speed: mode === 'won' ? ride.speed : ride.speed + ride.after * 3, mode, after: ride.after, act: attract ? 0 : ride.act, hop: hopOver });
    rug.pose(clock, {
      x: ride.x, z: -nana.carried, handX: nana.fists.x, handY: nana.fists.y, buck: ride.buckPower,
      taut: clamp(Math.max(ride.pullWind, ride.surge * 0.8), 0, 1), bank: clamp(ride.tiltX, -1, 1), speed: mode === 'fallen' ? 8 : ride.speed,
    });

    if (mode === 'fallen') {
      slideSpeed *= Math.exp(-dt * 2.2);
      const wall = 5.6;
      slide = clamp(ride.x + slide + slideSpeed * dt, -wall, wall) - ride.x;
      if (ride.after > 0.78 && !skidded) {
        skidded = true;
        play('skid');
        say('Whump!', rider.head, CREAM, 1.7, 1.1);
        dust(20, ride.x + slide, 1.1, 3.6);
        if (!attract) shake = Math.max(shake, 0.32);
      }
      // Carpet burn is a real injury: his seat smokes.
      if (skidded && Math.random() < dt * (kit.quality === 'low' ? 10 : 22)) puffs.emit({ x: ride.x + slide + (Math.random() - 0.5) * 0.4, y: 0.15, z: 0.75, vx: (Math.random() - 0.5) * 0.9, vy: 1 + Math.random() * 0.7, vz: -0.3, life: 1.3, size: 0.24, r: 0.42, g: 0.38, b: 0.4, grow: 1.6 });
    } else if (ride.speed > 3 && ride.air <= 0 && Math.random() < dt * (kit.quality === 'low' ? 8 : 18)) {
      puffs.emit({ x: ride.x + (Math.random() - 0.5) * 2.2, y: 0.1, z: 2.1, vx: (Math.random() - 0.5) * 0.8, vy: 0.5 + Math.random() * 0.5, vz: 0, life: 0.8, size: 0.28, r: 0.78, g: 0.68, b: 0.6, grow: 2 });
    }

    // By the time the bull is on the rope the rug is striking sparks.
    if (!attract && mode === 'ride' && ride.act > 1 && Math.random() < dt * (kit.quality === 'low' ? 12 : 16 * ride.act)) {
      puffs.emit({ x: ride.x + (Math.random() < 0.5 ? -1.1 : 1.1), y: 0.1, z: 1.9, vx: (Math.random() - 0.5) * 2.5, vy: 1 + Math.random() * 2, vz: 2, life: 0.45, size: 0.09, r: 3, g: 1.5, b: 0.4, weight: 6 });
    }

    const next = ride.moons.find((moon) => moon.state === 'hanging' && moon.at - ride.distance < 3.4 && moon.at - ride.distance > -0.6);
    const inReach = next !== undefined && mode === 'ride' && Math.abs(next.x - ride.handX) < 1.7;
    if (next) moonAt.set(next.x, next.y, -(next.at - ride.distance));
    rider.pose(dt, {
      clock, x: ride.x, foot: rug.underfoot(), air: ride.air, tiltX: ride.tiltX, tiltZ: ride.tiltZ, leanX: ride.leanX,
      buck: ride.buckPower, mode, after: ride.after, hats: attract ? 0 : ride.act, moon: inReach ? moonAt : null, slide,
    });
    moons.update(dt, clock, ride.moons, ride.distance, rider.hand);
    hall.update(dt, clock, ride.distance, cheer, flash, !attract && ride.act === ACTS.length - 1 ? -GIANT_AHEAD - nana.carried * 0.5 : null);
    hall.candles(clock, attract ? [] : ride.candles, ride.distance, kit.reducedMotion);
    placeCamera(dt);
    kit.renderer.getDrawingBufferSize(view);
    puffs.update(dt, roll, view.y, camera.fov);
    sound.update({ playing: !attract && !ended && mode === 'ride', progress: ride.progress, rush: rush * (mode === 'ride' ? 1 : 0.4), danger: clamp(ride.tilt, 0, 1), cheer: attract ? 0.05 : cheer, act: attract ? 0 : ride.act });
  };

  const readouts = () => {
    // How it is going, in the only terms that matter.
    const rank = rankFor(ride.score);
    if (rank !== lastRank) {
      if (lastRank !== '' && ride.phase === 'ride') {
        // Promoted in the saddle: a fanfare, and the crowd throws paper from both walls.
        kit.hud.say(`Now: ${rank}`, 2);
        play('rank');
        cheer = 1;
        for (let i = 0; i < (kit.quality === 'low' ? 16 : 36); i += 1) {
          const side = i % 2 === 0 ? -1 : 1;
          const [r, g, b] = [[0.9, 0.18, 0.16], [0.16, 0.75, 0.3], [1, 0.72, 0.2]][i % 3];
          puffs.emit({ x: ride.x + side * 4.6, y: 1.8, z: -3 + Math.random() * 2, vx: -side * (2 + Math.random() * 3), vy: 3 + Math.random() * 3, vz: 0, life: 1.4, size: 0.14, r, g, b, weight: 5 });
        }
      }
      lastRank = rank;
    }
    kit.hud.counter('score', 'Score', String(ride.score));
    kit.hud.counter('time', 'Hold on', String(Math.max(0, Math.ceil(ROUND - ride.time))));
    kit.hud.meter('balance', 'Balance', ride.phase === 'won' ? 1 : ride.balance);
  };

  const drawOverlay = (dt: number) => {
    const riding = ride.phase === 'ride';
    const left = ROUND - ride.time;
    middle.set(ride.x, 1.5, 0);
    nanaHead.copy(nana.head);
    const ahead = ride.candles.find((c) => c.tipping && !c.passed);
    const gap = ahead ? ahead.at - ride.distance : 99;
    const blocked = ahead !== undefined && ride.air <= 0 && gap < ride.speed * 0.8 && (ahead.side < 0 ? ride.x - RUG_HALF < 0.2 : ride.x + RUG_HALF > -0.2);
    if (blocked) hopAt.set(ride.x, 0.9, -gap);
    overlay.draw(dt, {
      rider: middle,
      cue: cueNow(),
      nana: riding && ride.pullWind > 0 ? nanaHead : null,
      wind: ride.pullWind,
      warning: GROANS[ride.act],
      hop: riding && blocked ? hopAt : null,
      countdown: riding && left < 5 ? left : null,
      danger: riding && !kit.reducedMotion ? clamp((ride.tilt - 0.5) * 2, 0, 1) : 0,
    });
  };

  const finish = () => {
    ended = true;
    overlay.clear();
    const won = ride.phase === 'won';
    const rank = rankFor(ride.score);
    const next = nextRank(ride.score);
    const results = [
      { label: 'Time on the rug', value: `${ride.time.toFixed(1)} s` },
      { label: 'Paper moons', value: String(ride.moonsTaken) },
      { label: 'Best streak', value: `x${ride.bestCombo}` },
      { label: 'Pulls survived', value: String(ride.pullsSurvived + ride.dodges) },
    ];
    if (next) results.push({ label: `${next.title} at`, value: String(next.from) });
    kit.end({ won, title: rank, reason: won ? 'Nana, Grandpa, bingo night, a bull and Great Grandma could not shift you.' : REASONS[ride.cause], results });
  };

  // Bright things glow, except at low quality, which draws straight to the view.
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';
  // Whoever is still to come is drawn once, hidden under the first picture, at each quality: otherwise the view
  // would stop for a moment as every newcomer arrives.
  let warmed = '';
  const render = (renderer: THREE.WebGLRenderer) => {
    if (warmed !== kit.quality) {
      warmed = kit.quality;
      const waiting: THREE.Object3D[] = [];
      scene.traverse((thing) => { if (!thing.visible) waiting.push(thing); });
      for (const thing of waiting) thing.visible = true;
      draw(renderer);
      for (const thing of waiting) thing.visible = false;
    }
    draw(renderer);
  };
  const draw = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      composer.setPixelRatio(1);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.3, 0.5, 1.25));
      composer.addPass(new OutputPass());
    }
    const size = `${sized.x}x${sized.y}`;
    if (size !== composedAt) { composedAt = size; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  return {
    scene,
    camera,
    render,
    start() {
      attract = false;
      ended = false;
      ride.reset();
      puffs.clear();
      crew.clear();
      flash = 0; popLeft = 0; toldMoon = false; lastRank = '';
      overlay.clear();
      steer = 0; steerY = 0; cheer = 0.8; shake = 0; slide = 0; slideSpeed = 0; skidded = false; lastTick = 0;
      snap = true;
      kit.hud.objective('Stay on the rug');
      overlay.caption(ACTS[0].caption, CREAM, 1.7);
      readouts();
      toldHow = false; nextYelp = 0; nextSteam = 0; bucks = 0;
    },
    update(dt, input: InputState) {
      if (!toldHow) {
        toldHow = true;
        kit.hud.say(input.device === 'touch' ? 'Drag to lean. Tap Hop to hop.' : input.device === 'gamepad' ? 'Left stick leans. A hops.' : 'A and D lean. Space hops.', 4);
      }
      // A mouse, or a thumb on the right of a touch screen, leans too: a flick is a lean that springs back.
      steer = clamp(steer * Math.exp(-dt * 7) + input.look.x * 5, -1, 1);
      steerY = clamp(steerY * Math.exp(-dt * 7) + input.look.y * 5, -1, 1);
      const before = ride.distance;
      ride.step(dt, clamp(input.move.x + steer, -1, 1), clamp(input.move.y + steerY, -1, 1), input.pressed('jump'));
      show(dt, ride.distance - before);
      const left = Math.ceil(ROUND - ride.time);
      if (ride.phase === 'ride' && left <= 5 && left !== lastTick) { lastTick = left; play('tick'); }
      readouts();
      drawOverlay(dt);
      if (!ended && ride.phase !== 'ride' && ride.after > (ride.phase === 'won' ? WIN_SCENE : FALL_SCENE)) finish();
    },
    idle(dt) {
      if (!attract && ride.phase === 'ride') { attract = true; snap = true; overlay.clear(); crew.clear(); ride.reset(); }
      const before = ride.distance;
      if (attract) {
        if (ride.phase !== 'ride' || ride.time > ROUND - 2) { ride.reset(); slide = 0; }
        // It balances itself, and sways for the camera.
        const goal = Math.sin(clock * 1.3) * 0.3;
        ride.step(dt, clamp((goal - ride.tiltX) * 4 - ride.spinX * 1.4, -1, 1) - ride.x * 0.12, clamp(ride.tiltZ * 3 + ride.spinZ, -1, 1), false);
        ride.x *= Math.exp(-dt * 1.5);
      } else ride.step(dt, 0, 0, false);
      show(dt, ride.distance - before);
    },
    snapshot() {
      // The title screen's ride plays itself: it is nobody's run.
      if (attract) return { score: 0, progress: 0, health: 1, stats: { speed: 0, distance: 0, tilt: 0, tiltBack: 0, place: 0, height: 0, combo: 0, moons: 0, pulls: 0, dodges: 0, candles: 0, act: 0, pull: 0, pullSide: 0 } };
      return {
        score: ride.score,
        progress: ride.progress,
        health: ride.phase === 'won' ? 1 : ride.balance,
        stats: {
          speed: Math.round(ride.speed * 10) / 10, distance: Math.round(ride.distance * 10) / 10, tilt: ride.tiltX, tiltBack: ride.tiltZ, place: ride.x, height: ride.air,
          combo: ride.combo, moons: ride.moonsTaken, pulls: ride.pullsSurvived, dodges: ride.dodges, candles: ride.candlesCleared, act: ride.act,
          pull: ride.pullWind, pullSide: ride.pullSide,
        },
      };
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Rug Rodeo',
  tagline: 'It is her rug. You are on it.',
  briefing: 'Nana wants her rug back and you are riding it like a bull. Lean to stay on, hop the falling candles and grab paper moons. Last 30 seconds.',
  theme: { accent: '#ffd35c', ink: '#fff4d6', surface: '#2a0f1c' },
  actions: { jump: 'Hop' },
  setup,
};
