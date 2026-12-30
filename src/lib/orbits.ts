interface Orbit {
  path: string;
  dots: number;
}

interface Ellipse {
  rx: number;
  ry: number;
}

/** Orbits from the inside out, lying down. */
const WIDE: Ellipse[] = [
  { rx: 292, ry: 142 },
  { rx: 368, ry: 178 },
  { rx: 445, ry: 216 },
  { rx: 520, ry: 252 },
];
/** Tall screens are too narrow for four orbits: the planets share one, standing up. */
const TALL: Ellipse = { rx: 228, ry: 330 };
const WIDE_TILT = -12;
const TALL_TILT = -8;

const WIDE_DOT_GAP = 15;
const TALL_DOT_GAP = 20;

const round = (value: number) => Number(value.toFixed(1));

/**
 * SVG path of an orbit centred on (0, 0). It starts at the left tip and goes
 * through the bottom first, so the first half of the lap is the one closest to us.
 */
function toPath({ rx, ry }: Ellipse, degrees: number): string {
  const tilt = (degrees * Math.PI) / 180;
  const x = round(rx * Math.cos(tilt));
  const y = round(rx * Math.sin(tilt));
  const arc = `A${rx} ${ry} ${degrees} 0 0`;
  return `M${-x} ${-y} ${arc} ${x} ${y} ${arc} ${-x} ${-y}`;
}

/** Always even, so small screens can skip every other dot. */
function countDots({ rx, ry }: Ellipse, gap: number): number {
  const perimeter = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
  return 2 * Math.round(perimeter / gap / 2);
}

const toOrbit = (ellipse: Ellipse, tilt: number, gap: number): Orbit => ({
  path: toPath(ellipse, tilt),
  dots: countDots(ellipse, gap),
});

export const wideOrbits = WIDE.map((ellipse) => toOrbit(ellipse, WIDE_TILT, WIDE_DOT_GAP));
export const tallOrbit = toOrbit(TALL, TALL_TILT, TALL_DOT_GAP);
