import { createTentacle, drawTentacle, random, type Tentacle, type TentacleShape } from './tentacle';

/**
 * The monster leans in from one edge of the screen every now and then, moves its
 * tentacles for a while and hides again. Side, height and timing are random.
 */

const WIDTH = 440;
const HEIGHT = 680;
/** The art is drawn at a larger size than it is shown. */
const ART_SCALE = 0.72;
const BODY = { x: -200, y: 0, width: 460, height: 600 };

const FIRST_VISIT = 5;
const REST: [number, number] = [18, 38];
const STAY: [number, number] = [10, 16];
const SLIDE = 2.2;

const TENTACLES: TentacleShape[] = [
  { pose: [[60, 110], [120, -10], [300, -20], [330, 150], [345, 220], [300, 250], [330, 290]], baseWidth: 36, tipWidth: 9, suckers: 1 },
  { pose: [[40, 520], [130, 680], [330, 650], [370, 540], [388, 480], [350, 450], [372, 424]], baseWidth: 38, tipWidth: 9, suckers: -1 },
  { pose: [[150, 330], [220, 300], [250, 230], [320, 250], [390, 270], [400, 340], [440, 330]], baseWidth: 32, tipWidth: 8, suckers: 1 },
  { pose: [[130, 450], [210, 470], [260, 380], [340, 400], [410, 418], [420, 480], [466, 470]], baseWidth: 32, tipWidth: 8, suckers: 1 },
];

const EYES = [
  { x: 96, y: 250, radius: 104 },
  { x: 168, y: 398, radius: 50 },
  { x: 70, y: 424, radius: 57 },
  { x: 34, y: 118, radius: 48 },
];
const BLINK = 0.16;

type Side = 'left' | 'right';

interface Visit {
  start: number;
  stay: number;
  phases: [number, number, number];
  tentacles: Tentacle[];
  /** When each eye blinks next: they do it on their own. */
  blinks: number[];
}

export function haunt(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const body = loadImage(canvas.dataset.body);
  const eyelids = loadImage(canvas.dataset.eyelids);
  const grain = createGrain(ctx);

  let side: Side | undefined;

  const appear = () => {
    const resolution = Math.min(2, window.devicePixelRatio * sceneryScale() * 1.2);
    canvas.width = WIDTH * resolution;
    canvas.height = HEIGHT * resolution;

    side = nextSide(side);
    canvas.dataset.side = side;
    canvas.style.setProperty('--shift', String(side === 'left' ? random(-6, 40) : random(-60, 14)));

    const visit: Visit = {
      start: performance.now(),
      stay: random(...STAY),
      phases: [random(0, 9), random(0, 9), random(0, 9)],
      tentacles: TENTACLES.map(createTentacle),
      blinks: EYES.map(() => random(2, 6)),
    };

    const frame = (now: number) => {
      const time = (now - visit.start) / 1000;
      if (time < SLIDE + visit.stay + SLIDE) {
        draw(time, visit, resolution);
        requestAnimationFrame(frame);
      } else {
        delete canvas.dataset.side;
        setTimeout(appear, random(...REST) * 1000);
      }
    };
    requestAnimationFrame(frame);
  };

  const draw = (time: number, { stay, phases: [a, b, c], tentacles, blinks }: Visit, resolution: number) => {
    const { sin } = Math;
    const hidden = 1 - ease(time / SLIDE) + ease((time - SLIDE - stay) / SLIDE);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(resolution * ART_SCALE, resolution * ART_SCALE);
    ctx.lineJoin = ctx.lineCap = 'round';

    // Drifts and breathes around a point outside the screen, so the cut never shows.
    ctx.translate(-72 - 560 * hidden + 11 * sin(time * 0.8 + a) + 6 * sin(time * 1.7 + b), 440 + 9 * sin(time * 0.95 + c) + 5 * sin(time * 2.1 + a));
    ctx.rotate((2.2 * sin(time * 0.7 + b) + 1.2 * sin(time * 1.9 + c) - 7 * hidden) * (Math.PI / 180));
    const breath = 1 + 0.016 * sin(time * 2 + a);
    ctx.scale(breath, 1 / breath);
    ctx.translate(60, -290);

    for (const tentacle of tentacles) drawTentacle(ctx, tentacle, time);
    if (isReady(body)) ctx.drawImage(body, BODY.x, BODY.y, BODY.width, BODY.height);

    EYES.forEach((eye, i) => {
      if (time > blinks[i] + BLINK) blinks[i] = time + random(0.8, 5);
      else if (time > blinks[i] && isReady(eyelids)) closeEye(eye);
    });

    // Printed-paper grain, only over what is already painted.
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = grain;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'source-over';
  };

  const closeEye = ({ x, y, radius }: (typeof EYES)[number]) => {
    const ratio = eyelids.naturalWidth / BODY.width;
    const size = 2 * radius;
    ctx.drawImage(eyelids, (x - radius - BODY.x) * ratio, (y - radius - BODY.y) * ratio, size * ratio, size * ratio, x - radius, y - radius, size, size);
  };

  setTimeout(appear, FIRST_VISIT * 1000);
}

/** Starts on the left and then usually, but not always, changes sides. */
function nextSide(previous?: Side): Side {
  if (!previous) return 'left';
  const other = previous === 'left' ? 'right' : 'left';
  return Math.random() < 0.7 ? other : previous;
}

const sceneryScale = () => Number(getComputedStyle(document.documentElement).getPropertyValue('--scenery-scale')) || 1;

function ease(progress: number): number {
  const t = Math.min(1, Math.max(0, progress));
  return t * t * (3 - 2 * t);
}

function loadImage(src = ''): HTMLImageElement {
  const image = new Image();
  image.src = src;
  return image;
}

const isReady = (image: HTMLImageElement) => image.complete && image.naturalWidth > 0;

function createGrain(target: CanvasRenderingContext2D): CanvasPattern {
  const size = 160;
  const tile = document.createElement('canvas');
  tile.width = tile.height = size;
  const ctx = tile.getContext('2d')!;
  for (let i = 0; i < 5200; i++) {
    ctx.fillStyle = Math.random() < 0.5 ? 'rgba(20, 8, 40, .11)' : 'rgba(255, 255, 255, .07)';
    ctx.fillRect(Math.random() * size, Math.random() * size, 1.4, 1.4);
  }
  return target.createPattern(tile, 'repeat')!;
}
