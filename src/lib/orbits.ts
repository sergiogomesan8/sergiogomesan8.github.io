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

export const wideOrbits = WIDE.map((orbit) => toPath(orbit, WIDE_TILT));
export const tallOrbit = toPath(TALL, TALL_TILT);
