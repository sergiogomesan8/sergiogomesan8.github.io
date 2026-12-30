import { reducedMotion } from '../lib/reduced-motion';
import { random } from './tentacle';

/** The meteor and the rocks take turns crossing the sky, and wait while the monster is out. */

const FIRST_VISIT = 2;
const REST: [number, number] = [26, 46];
const METEOR_CROSSING = 6.5;
const ROCK_CROSSING = 24;
const MARGIN = 60;

const meteor = document.querySelector<HTMLElement>('[data-meteor]');
const rocks = [...document.querySelectorAll<HTMLElement>('[data-rock]')];

async function cross(visitor: HTMLElement, seconds: number, toKeyframes: (width: number) => Keyframe[]) {
  visitor.hidden = false;
  await visitor.animate(toKeyframes(visitor.offsetWidth), { duration: seconds * 1000 }).finished;
  visitor.hidden = true;
}

function meteorFalls(width: number): Keyframe[] {
  const from = innerWidth + MARGIN;
  const to = -width - MARGIN;
  const top = -innerWidth * 0.3 - width * 0.1;
  return [
    { transform: `translate(${from}px, ${top}px)` },
    { transform: `translate(${to}px, ${top + (from - to) / 2}px)` },
  ];
}

function rockDrifts(width: number): Keyframe[] {
  const top = innerHeight * random(0.12, 0.62);
  return [
    { transform: `translate(${innerWidth + MARGIN}px, ${top}px)` },
    { transform: `translate(${-width - MARGIN}px, ${top + innerHeight * 0.12}px) rotate(200deg)` },
  ];
}

const isMonsterOut = () => document.querySelector('[data-monster][data-side]') !== null;

async function visit(isMeteorTurn: boolean) {
  const canVisit = !reducedMotion.matches && !isMonsterOut();
  if (canVisit) {
    if (isMeteorTurn && meteor) await cross(meteor, METEOR_CROSSING, meteorFalls);
    else await cross(rocks[Math.floor(random(0, rocks.length))], ROCK_CROSSING, rockDrifts);
  }
  setTimeout(visit, random(...REST) * 1000, canVisit ? !isMeteorTurn : isMeteorTurn);
}

setTimeout(visit, FIRST_VISIT * 1000, true);
