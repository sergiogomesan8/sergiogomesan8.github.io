interface Ellipse {
  rx: number;
  ry: number;
}

/** Orbits from the inside out. Wide screens lay them down, phones stand them up. */
const WIDE: Ellipse[] = [
  { rx: 292, ry: 142 },
  { rx: 368, ry: 178 },
  { rx: 445, ry: 216 },
  { rx: 520, ry: 252 },
];
const TALL: Ellipse[] = [
  { rx: 176, ry: 268 },
  { rx: 210, ry: 332 },
  { rx: 242, ry: 396 },
  { rx: 268, ry: 460 },
];
const TILT = -12;

const round = (value: number) => Number(value.toFixed(1));

/**
 * SVG path of an orbit centred on (0, 0). It starts at the left tip and goes
 * through the bottom first, so the first half of the lap is the one closest to us.
 */
function toPath({ rx, ry }: Ellipse): string {
  const tilt = (TILT * Math.PI) / 180;
  const x = round(rx * Math.cos(tilt));
  const y = round(rx * Math.sin(tilt));
  const arc = `A${rx} ${ry} ${TILT} 0 0`;
  return `M${-x} ${-y} ${arc} ${x} ${y} ${arc} ${-x} ${-y}`;
}

export const wideOrbits = WIDE.map(toPath);
export const tallOrbits = TALL.map(toPath);
