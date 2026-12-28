// The ride itself, with no graphics in it: the rug's course, the rider's balance, Nana's pulls, the paper
// moons and the candles in the way. The other files draw what is worked out here.
import {
  ACTS, CANDLE_POINTS, CATCH, CONTROL, DAMP, DODGE_POINTS, GOLD_POINTS, GRAVITY, HOP, LANE, MAX_COMBO, MOON_POINTS,
  PULLS, PULL_POINTS, ROUND, RUG_HALF, SECOND_POINTS, SPEED_END, SPEED_START, TOPPLE, TOPPLES,
} from './rules';

export type Phase = 'ride' | 'fallen' | 'won';
export type FallCause = 'pull' | 'candle' | 'lean' | 'buck';

export interface Moon {
  /** How far along the course it hangs, its place across the ballroom, and its height. */
  at: number; x: number; y: number;
  gold: boolean;
  /** Moons grow through the round, and are as much easier to reach. */
  size: number;
  /** hanging: still to come. taken: grabbed. missed: gone by. */
  state: 'hanging' | 'taken' | 'missed';
}

export interface FallingCandle {
  at: number;
  /** -1 stands on the left and falls to the right, 1 the other way about. */
  side: number;
  /** 0 upright, 1 flat on the floor. */
  fall: number;
  speed: number;
  tipping: boolean; landed: boolean; passed: boolean;
  /** Falls at the same moment as one from the other side, so there is no way round. The second of the two is the twin. */
  pair: boolean; twin: boolean;
}

export interface RideEvents {
  /** Somebody else has come to help Nana. */
  act(index: number): void;
  windUp(side: number): void;
  yank(side: number, power: number, dodged: boolean): void;
  /** The rider is still on, a moment after a pull. */
  held(points: number): void;
  /** All but off, and back up. */
  saved(): void;
  grab(moon: Moon, points: number): void;
  miss(hadCombo: boolean): void;
  hop(): void;
  land(): void;
  buck(power: number): void;
  creak(candle: FallingCandle): void;
  thud(candle: FallingCandle): void;
  bump(candle: FallingCandle): void;
  cleared(points: number): void;
  fell(cause: FallCause): void;
  won(): void;
}

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

export class Ride {
  phase: Phase = 'ride';
  time = 0;
  /** Seconds since the round was decided. */
  after = 0;
  distance = 0;
  speed = SPEED_START;
  /** The rug's place across the ballroom. */
  x = 0;
  vx = 0;
  /** Balance: x is right, z is back toward the camera. The length of it at 1 is a fall. */
  tiltX = 0;
  tiltZ = 0;
  spinX = 0;
  spinZ = 0;
  leanX = 0;
  leanY = 0;
  air = 0;
  rise = 0;
  /** The last heave, fading: the rug surges with it. */
  surge = 0;
  buckPower = 0;
  score = 0;
  combo = 0;
  bestCombo = 0;
  moonsTaken = 0;
  pullsSurvived = 0;
  dodges = 0;
  candlesCleared = 0;
  /** How far the joke has gone: an index into ACTS. */
  act = 0;
  /** The pull being wound up: which side (-1, 0 straight ahead, 1) and how far along, 0 to 1. */
  pullSide = 0;
  pullWind = 0;
  cause: FallCause = 'lean';
  moons: Moon[] = [];
  candles: FallingCandle[] = [];

  private pullIndex = 0;
  /** Seconds since the rider last leaned at all: a passenger gets thrown sooner. */
  private limp = 0;
  private sinceHop = 9;
  private lastJolt: FallCause = 'buck';
  private joltAge = 9;
  private pullOwed = 0;
  private pointsOwed = 0;
  /** The worst tilt since the rider was last steady. */
  private worst = 0;
  private nextBuck = 1.2;
  private buckSide = 1;
  private nextMoon = 0;
  private moonX = 0;
  private moonCount = 0;
  private secondsPaid = 0;
  private events: RideEvents;

  constructor(events: RideEvents) {
    this.events = events;
    this.reset();
  }

  reset(): void {
    this.phase = 'ride';
    this.time = 0; this.after = 0; this.distance = 0; this.speed = SPEED_START;
    this.x = 0; this.vx = 0; this.tiltX = 0; this.tiltZ = 0; this.spinX = 0; this.spinZ = 0;
    this.leanX = 0; this.leanY = 0; this.air = 0; this.rise = 0; this.surge = 0; this.buckPower = 0;
    this.score = 0; this.combo = 0; this.bestCombo = 0; this.moonsTaken = 0; this.pullsSurvived = 0; this.dodges = 0; this.candlesCleared = 0;
    this.pullSide = 0; this.pullWind = 0; this.pullIndex = 0; this.pullOwed = 0; this.pointsOwed = 0; this.worst = 0; this.act = 0;
    this.limp = 0; this.sinceHop = 9; this.joltAge = 9; this.lastJolt = 'buck'; this.nextBuck = 1.2; this.buckSide = Math.random() < 0.5 ? -1 : 1;
    this.moons = []; this.nextMoon = 17; this.moonX = 0; this.moonCount = 0; this.secondsPaid = 0;
    let side = Math.random() < 0.5 ? -1 : 1;
    this.candles = TOPPLES.flatMap(({ at, pair }) => {
      side = Math.random() < 0.7 ? -side : side;
      const one: FallingCandle = { at: Ride.distanceAt(at), side, fall: 0, speed: 0, tipping: false, landed: false, passed: false, pair, twin: false };
      return pair ? [one, { ...one, side: -side, twin: true }] : [one];
    });
  }

  /** How far the rug has come after so many seconds. */
  static distanceAt(t: number): number {
    return SPEED_START * t + ((SPEED_END - SPEED_START) * t * t) / (2 * ROUND);
  }

  /** How fast it goes by the time it has come so far. */
  private static speedAt(distance: number): number {
    return Math.sqrt(SPEED_START * SPEED_START + (2 * distance * (SPEED_END - SPEED_START)) / ROUND);
  }

  get tilt(): number { return Math.hypot(this.tiltX, this.tiltZ); }
  get balance(): number { return this.phase === 'fallen' ? 0 : clamp(1 - this.tilt, 0.01, 1); }
  get progress(): number { return clamp(this.time / ROUND, 0, 1); }
  /** Where the raised hand is, across the ballroom. */
  get handX(): number { return this.x + Math.sin(clamp(this.tiltX, -1, 1) * 1.05) * 2; }

  /** leanX is right, leanY is forward, each -1 to 1. */
  step(dt: number, leanX: number, leanY: number, hop: boolean): void {
    if (this.phase !== 'ride') { this.coast(dt); return; }
    this.time += dt;
    this.leanX = leanX;
    this.leanY = leanY;
    const hard = this.time / ROUND;
    this.speed = SPEED_START + (SPEED_END - SPEED_START) * Math.min(1, hard);
    this.distance += (this.speed + this.surge * 3) * dt;
    this.surge *= Math.exp(-dt * 4);
    this.buckPower *= Math.exp(-dt * 4.5);
    this.sinceHop += dt;
    this.joltAge += dt;

    if (this.act + 1 < ACTS.length && this.time >= ACTS[this.act + 1].at) { this.act += 1; this.events.act(this.act); }
    this.balanceStep(dt, leanX, leanY);
    this.hopStep(dt, hop);
    this.pullStep(dt);
    this.buckStep(dt, hard);
    this.moonStep();
    this.candleStep(dt);

    const seconds = Math.floor(this.time);
    if (seconds > this.secondsPaid && seconds <= ROUND) { this.score += (seconds - this.secondsPaid) * SECOND_POINTS; this.secondsPaid = seconds; }

    this.worst = Math.max(this.worst, this.tilt);
    if (this.tilt < 0.35) { if (this.worst > 0.8 && this.tilt < 1) this.events.saved(); this.worst = 0; }
    if (this.tilt >= 1) {
      this.phase = 'fallen';
      this.cause = this.joltAge < 1.3 ? this.lastJolt : 'lean';
      this.pullWind = 0;
      this.events.fell(this.cause);
    } else if (this.time >= ROUND) {
      this.time = ROUND;
      this.phase = 'won';
      this.pullWind = 0;
      this.events.won();
    }
  }

  private balanceStep(dt: number, leanX: number, leanY: number): void {
    const grip = this.air > 0.05 ? 0.6 : 1;
    // Leaning into a tilt does less the further over the rider is, so holding a key is a slow mistake, not an instant one.
    // The first few seconds forgive: long enough to find out what a lean does.
    const early = Math.min(1, 0.4 + this.time * 0.15);
    const pushX = CONTROL * leanX * (leanX * this.tiltX < 0 ? CATCH : (1 - 0.7 * Math.abs(this.tiltX)) * early) * grip;
    const pushZ = -CONTROL * leanY * (leanY * this.tiltZ > 0 ? CATCH : 0.8) * grip;
    this.limp = Math.abs(leanX) + Math.abs(leanY) > 0.05 ? 0 : this.limp + dt;
    const topple = TOPPLE * (1 + Math.max(0, this.limp - 3.5) * 0.5) * Math.min(1, 0.15 + this.time * 0.2);
    this.spinX += (topple * this.tiltX + pushX - DAMP * this.spinX) * dt;
    // Fore and aft the rider half recovers alone: side to side is the game.
    this.spinZ += (-2.2 * this.tiltZ + pushZ - DAMP * this.spinZ) * dt;
    this.tiltX += this.spinX * dt;
    this.tiltZ += this.spinZ * dt;
    // The rug carves the way the rider leans.
    const want = 4.6 * leanX + 2.6 * this.tiltX;
    this.vx += (want - this.vx) * (1 - Math.exp(-dt * 6));
    this.x += this.vx * dt;
    if (Math.abs(this.x) > LANE) { this.x = clamp(this.x, -LANE, LANE); this.vx *= -0.3; }
  }

  private hopStep(dt: number, hop: boolean): void {
    if (hop && this.air <= 0 && this.sinceHop > 0.2) {
      this.rise = HOP;
      this.air = 0.001;
      this.events.hop();
    }
    if (this.air > 0) {
      this.rise -= GRAVITY * dt;
      this.air += this.rise * dt;
      if (this.air <= 0) {
        this.air = 0;
        this.rise = 0;
        // Landing on a moving rug costs a little balance; hopping again and again costs a lot.
        const wobble = this.sinceHop < 0.95 ? 0.85 : 0.3;
        this.jolt(this.tiltX >= 0 ? wobble : -wobble, 0, null);
        this.sinceHop = 0;
        this.events.land();
      }
    }
  }

  private jolt(x: number, z: number, why: FallCause | null): void {
    this.spinX += x;
    this.spinZ += z;
    if (why) { this.lastJolt = why; this.joltAge = 0; }
  }

  private pullStep(dt: number): void {
    const pull = this.pullIndex < PULLS.length ? PULLS[this.pullIndex] : null;
    if (this.pullOwed > 0) {
      this.pullOwed -= dt;
      if (this.pullOwed <= 0) { this.pullsSurvived += 1; this.score += this.pointsOwed; this.events.held(this.pointsOwed); }
    }
    if (!pull) { this.pullWind = 0; return; }
    const notice = 1.05 - 0.35 * (this.time / ROUND);
    if (this.time < pull.at - notice) { this.pullWind = 0; return; }
    if (this.pullWind === 0) {
      const roll = Math.random();
      // The first one always goes sideways, so its lesson is plain.
      this.pullSide = this.pullIndex > 1 && roll < 0.22 ? 0 : roll < 0.61 ? -1 : 1;
      this.events.windUp(this.pullSide);
    }
    this.pullWind = clamp((this.time - (pull.at - notice)) / notice, 0.001, 1);
    if (this.time < pull.at) return;
    const dodged = this.air > 0.12;
    // The rug goes toward Nana and the rider is left behind.
    if (dodged) {
      this.dodges += 1;
      this.score += DODGE_POINTS * (this.act + 1);
    } else {
      this.pullOwed = 0.9;
      this.pointsOwed = PULL_POINTS * (this.act + 1);
      if (this.pullSide === 0) this.jolt((Math.random() - 0.5) * 0.7, pull.power * 1.45, 'pull');
      else this.jolt(-this.pullSide * pull.power, pull.power * 0.35, 'pull');
    }
    this.vx += this.pullSide * pull.power * 1.6;
    this.surge = pull.power;
    this.events.yank(this.pullSide, pull.power, dodged);
    this.pullIndex += 1;
    this.pullWind = 0;
  }

  private buckStep(dt: number, hard: number): void {
    this.nextBuck -= dt;
    if (this.nextBuck > 0) return;
    this.nextBuck = 0.95 - hard * 0.35 + Math.random() * 0.3;
    this.buckSide = Math.random() < 0.75 ? -this.buckSide : this.buckSide;
    const power = 0.3 + hard * 0.3;
    this.buckPower = 0.6 + hard * 1.1;
    if (this.air <= 0) this.jolt(this.buckSide * power, power * 0.3, this.joltAge > 1.3 ? 'buck' : null);
    this.events.buck(power);
  }

  private moonStep(): void {
    while (this.nextMoon < this.distance + 62) {
      const late = clamp(this.nextMoon / Ride.distanceAt(ROUND), 0, 1);
      const size = 1 + late * 0.75;
      const swing = 1.1 + Math.random() * (2.1 - late * 0.7);
      let x = this.moonX + (Math.random() < 0.5 ? -swing : swing);
      if (Math.abs(x) > 3.6) x = this.moonX - Math.sign(x) * swing;
      this.moonX = clamp(x, -3.6, 3.6);
      this.moonCount += 1;
      const gold = this.moonCount % 7 === 0;
      this.moons.push({ at: this.nextMoon, x: this.moonX, y: gold ? 3.5 : 2.55 + Math.random() * 0.25, gold, size, state: 'hanging' });
      this.nextMoon += (gold ? 1.3 : 1.05 - late * 0.2) * Ride.speedAt(this.nextMoon);
    }
    for (const moon of this.moons) {
      if (moon.state !== 'hanging' || this.distance < moon.at - 0.3) continue;
      const near = Math.abs(moon.x - this.handX) < 0.8 + moon.size * 0.25 && (!moon.gold || this.air > 0.35);
      if (near) {
        moon.state = 'taken';
        this.combo = Math.min(MAX_COMBO, this.combo + 1);
        this.bestCombo = Math.max(this.bestCombo, this.combo);
        this.moonsTaken += 1;
        const points = (moon.gold ? GOLD_POINTS : MOON_POINTS) * this.combo;
        this.score += points;
        this.events.grab(moon, points);
      } else if (this.distance > moon.at + 0.7) {
        moon.state = 'missed';
        if (!moon.gold) { this.events.miss(this.combo > 1); this.combo = 0; }
      }
    }
    if (this.moons.length > 0 && this.moons[0].at < this.distance - 14) this.moons.shift();
  }

  private candleStep(dt: number): void {
    for (const candle of this.candles) {
      const ahead = candle.at - this.distance;
      if (!candle.tipping && ahead < this.speed * 2.1) { candle.tipping = true; candle.speed = 0.12; if (!candle.twin) this.events.creak(candle); }
      if (candle.tipping && !candle.landed) {
        candle.speed += (0.35 + candle.fall * 5) * dt;
        candle.fall += candle.speed * dt;
        if (candle.fall >= 1) { candle.fall = 1; candle.landed = true; this.events.thud(candle); }
      }
      if (candle.passed || ahead > 0.4) continue;
      candle.passed = true;
      if (candle.twin) continue;
      // It reaches from its own wall to a little past the middle.
      const clear = !candle.pair && (candle.side < 0 ? this.x - RUG_HALF > 0.1 : this.x + RUG_HALF < -0.1);
      if (this.air > 0.3) {
        this.candlesCleared += 1;
        this.score += CANDLE_POINTS;
        this.events.cleared(CANDLE_POINTS);
      } else if (!clear) {
        this.combo = 0;
        const way = this.tiltX === 0 ? candle.side : Math.sign(this.tiltX);
        this.rise = 3;
        this.air = 0.01;
        this.jolt(way * 1.15, 0.6, 'candle');
        this.events.bump(candle);
      }
    }
  }

  /** After the round is decided: everything rolls to a stop. */
  private coast(dt: number): void {
    this.after += dt;
    this.speed *= Math.exp(-dt * (this.phase === 'fallen' ? 2.1 : 1.7));
    this.distance += this.speed * dt;
    this.surge *= Math.exp(-dt * 4);
    this.buckPower *= Math.exp(-dt * 4);
    this.vx *= Math.exp(-dt * 5);
    this.leanX *= Math.exp(-dt * 6);
    this.x = clamp(this.x + this.vx * dt, -LANE, LANE);
    if (this.phase === 'won') {
      this.tiltX *= Math.exp(-dt * 6);
      this.tiltZ *= Math.exp(-dt * 6);
      if (this.air > 0) {
        this.rise -= GRAVITY * dt;
        this.air = Math.max(0, this.air + this.rise * dt);
      }
    }
    for (const candle of this.candles) {
      if (candle.tipping && !candle.landed) {
        candle.speed += (0.35 + candle.fall * 5) * dt;
        candle.fall = Math.min(1, candle.fall + candle.speed * dt);
        if (candle.fall >= 1) { candle.landed = true; this.events.thud(candle); }
      }
    }
  }
}
