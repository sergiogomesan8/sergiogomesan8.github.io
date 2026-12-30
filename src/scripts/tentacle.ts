export type Point = [x: number, y: number];

export interface TentacleShape {
  /** Resting pose: cubic Bézier curves, each one starting where the last ended. */
  pose: Point[];
  baseWidth: number;
  tipWidth: number;
  /** Which side of the tentacle the suckers are on. */
  suckers: 1 | -1;
}

interface Wave {
  speed: number;
  phase: number;
  amplitude: number;
  ripple: number;
}

export interface Tentacle extends TentacleShape {
  length: number;
  /** Direction of every joint at rest, in radians. */
  joints: number[];
  waves: Wave[];
  nextFlick: number;
  flickForce: number;
}

const INK = '#140A2B';
const SKIN = '#FF8A2E';
const SKIN_SHADE = '#E86A20';
const SKIN_LIGHT = '#FFB98A';
const BELLY = '#E8408F';
const BELLY_SHADE = 'rgba(168, 30, 116, .55)';
const FOLD = '#B03A2A';

const JOINTS = 36;
const FLICK_SECONDS = 1.1;

export const random = (min: number, max: number) => min + Math.random() * (max - min);

/** A tentacle with its own rhythm: no two of them, or two visits, move alike. */
export function createTentacle(shape: TentacleShape): Tentacle {
  const { length, joints } = measure(shape.pose);
  return {
    ...shape,
    length: length * random(0.94, 1.08),
    joints,
    waves: [
      { speed: random(0.45, 0.85), phase: random(0, 7), amplitude: random(0.34, 0.58), ripple: random(1.6, 2.6) },
      { speed: random(1, 1.7), phase: random(0, 7), amplitude: random(0.16, 0.3), ripple: random(3, 4.4) },
      { speed: random(1.9, 2.8), phase: random(0, 7), amplitude: random(0.05, 0.12), ripple: random(5, 7) },
    ],
    nextFlick: random(3, 7),
    flickForce: Math.random() < 0.5 ? 1 : -1,
  };
}

export function drawTentacle(ctx: CanvasRenderingContext2D, tentacle: Tentacle, time: number) {
  const { back, belly, fold, shine, suckers } = outline(tentacle, time);

  const skin = ctx.createLinearGradient(...back[2], ...back[11]);
  skin.addColorStop(0, SKIN_SHADE);
  skin.addColorStop(0.5, SKIN);

  fill(ctx, back, belly, skin);
  fill(ctx, fold, belly, BELLY);
  fill(ctx, suckers.map(({ at }) => at), belly, BELLY_SHADE);
  stroke(ctx, fold, FOLD, 2.4);
  stroke(ctx, shine.slice(3, 32), SKIN_LIGHT, 3.4);

  ctx.fillStyle = 'rgba(201, 71, 154, .75)';
  for (let i = 3; i < JOINTS - 3; i += 2) {
    const spot = mix(back[i], fold[i], 0.45 + 0.3 * Math.sin(i * 7.3));
    dot(ctx, spot, 1.2 + 0.9 * Math.abs(Math.sin(i * 3.1)));
  }

  for (let i = 3; i < JOINTS - 1; i += 2.6) {
    const { at, width, angle } = suckers[Math.round(i)];
    dot(ctx, at, width * 0.26, width * 0.19, angle, '#D9B0FF');
    ctx.strokeStyle = '#A81E74';
    ctx.lineWidth = Math.max(1, width * 0.07);
    ctx.stroke();
    dot(ctx, at, width * 0.11, width * 0.08, angle, '#7E4BE0');
  }

  // The base stays open so it melts into the body.
  stroke(ctx, [...back.slice(1), ...belly.slice(1).reverse()], INK, 7);
}

function outline(tentacle: Tentacle, time: number) {
  const { pose, joints, length, baseWidth, tipWidth } = tentacle;
  const back: Point[] = [];
  const belly: Point[] = [];
  const fold: Point[] = [];
  const shine: Point[] = [];
  const suckers: { at: Point; width: number; angle: number }[] = [];

  const flick = flickStrength(tentacle, time);
  let [x, y] = pose[0];

  for (let i = 0; i <= JOINTS; i++) {
    const along = i / JOINTS;
    const sway = tentacle.waves.reduce((sum, { speed, phase, amplitude, ripple }) => sum + amplitude * Math.sin(time * speed + phase - ripple * along), 0);
    const angle = joints[i] + along ** 0.85 * sway + flick * 0.55 * along * Math.sin(3.2 * along + 0.4);

    const taper = baseWidth + (tipWidth - baseWidth) * along ** 0.85;
    const roundTip = along > 0.93 ? Math.sqrt(1 - ((along - 0.93) / 0.07) ** 2) : 1;
    const width = Math.max(0.5, taper * roundTip);

    const across: Point = [-Math.sin(angle) * tentacle.suckers * width, Math.cos(angle) * tentacle.suckers * width];
    const at = (offset: number): Point => [x + across[0] * offset, y + across[1] * offset];
    back.push(at(-1));
    shine.push(at(-0.66));
    fold.push(at(0.14));
    suckers.push({ at: at(0.6), width, angle });
    belly.push(at(1));

    x += (Math.cos(angle) * length) / JOINTS;
    y += (Math.sin(angle) * length) / JOINTS;
  }
  return { back, belly, fold, shine, suckers };
}

/** Every now and then, and never on a fixed beat, a tentacle gives a sudden flick. */
function flickStrength(tentacle: Tentacle, time: number): number {
  if (time > tentacle.nextFlick + FLICK_SECONDS) {
    tentacle.nextFlick = time + random(0.6, 5);
    tentacle.flickForce = -Math.sign(tentacle.flickForce) * random(0.6, 1.3);
  }
  if (time < tentacle.nextFlick) return 0;
  return tentacle.flickForce * Math.sin(((time - tentacle.nextFlick) / FLICK_SECONDS) * Math.PI);
}

function measure(pose: Point[]) {
  const points = bezier(pose);
  const distances = [0];
  for (let i = 1; i < points.length; i++) {
    distances.push(distances[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  }
  const length = distances[distances.length - 1];

  const joints: number[] = [];
  let segment = 0;
  for (let i = 0; i <= JOINTS; i++) {
    while (segment < points.length - 2 && distances[segment + 1] < (length * i) / JOINTS) segment++;
    const [from, to] = [points[segment], points[segment + 1]];
    const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
    joints.push(i === 0 ? angle : closestTurn(angle, joints[i - 1]));
  }
  return { length, joints };
}

function bezier(pose: Point[], steps = 40): Point[] {
  const points: Point[] = [];
  for (let start = 0; start + 3 < pose.length; start += 3) {
    const [a, b, c, d] = pose.slice(start, start + 4);
    for (let step = 0; step < steps; step++) {
      const t = step / steps;
      const u = 1 - t;
      const axis = (i: 0 | 1) => u ** 3 * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t ** 3 * d[i];
      points.push([axis(0), axis(1)]);
    }
  }
  return [...points, pose[pose.length - 1]];
}

/** Same angle, expressed without jumping a full turn from the previous one. */
const closestTurn = (angle: number, previous: number) => angle - 2 * Math.PI * Math.round((angle - previous) / (2 * Math.PI));

const mix = (a: Point, b: Point, amount: number): Point => [a[0] + (b[0] - a[0]) * amount, a[1] + (b[1] - a[1]) * amount];

function trace(ctx: CanvasRenderingContext2D, points: Point[]) {
  ctx.beginPath();
  for (const point of points) ctx.lineTo(...point);
}

function fill(ctx: CanvasRenderingContext2D, side: Point[], otherSide: Point[], color: string | CanvasGradient) {
  trace(ctx, [...side, ...[...otherSide].reverse()]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function stroke(ctx: CanvasRenderingContext2D, points: Point[], color: string, width: number) {
  trace(ctx, points);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function dot(ctx: CanvasRenderingContext2D, [x, y]: Point, rx: number, ry = rx, angle = 0, color?: string) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, angle, 0, 2 * Math.PI);
  if (color) ctx.fillStyle = color;
  ctx.fill();
}
