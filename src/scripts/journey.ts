import { reducedMotion } from '../lib/reduced-motion';

const NARROW_SCREEN = 700;
const ARRIVAL_MARGIN = 60;
const PARKING_DISTANCE = 95;

const journey = document.querySelector<HTMLElement>('[data-journey]')!;
const routes = journey.querySelectorAll<SVGPathElement>('[data-route]');
const travelled = journey.querySelector<HTMLElement>('[data-travelled]')!;
const travelledContent = journey.querySelector<HTMLElement>('[data-travelled-content]')!;
const ship = journey.querySelector<SVGElement>('[data-ship]')!;
const stops = [...journey.querySelectorAll<HTMLElement>('[data-stop]')];

const route = routes[0];
let stopHeights: number[] = [];
let framePending = false;

function swing(width: number): number {
  return width < NARROW_SCREEN ? 20 : Math.min(150, width * 0.13);
}

function drawRoute() {
  const width = journey.clientWidth;
  const middle = width / 2;
  let previous = { x: middle, y: 0 };
  let path = `M${middle} 0`;

  stopHeights = stops.map((stop, index) => {
    const x = middle + (index % 2 ? 1 : -1) * swing(width);
    const y = stop.offsetTop + stop.offsetHeight / 2;
    const bend = (y - previous.y) / 2;
    path += `C${previous.x} ${previous.y + bend} ${x} ${y - bend} ${x} ${y}`;
    previous = { x, y };
    stop.style.setProperty('--x', `${x}px`);
    return y;
  });

  for (const line of routes) line.setAttribute('d', path);
  flyShip();
}

/** The route always goes down, so each height matches a single point of it. */
function distanceAtHeight(height: number): number {
  let from = 0;
  let to = route.getTotalLength();
  while (to - from > 0.5) {
    const middle = (from + to) / 2;
    if (route.getPointAtLength(middle).y < height) from = middle;
    else to = middle;
  }
  return from;
}

function shipHeight(): number {
  const present = stopHeights[stopHeights.length - 1];
  if (reducedMotion.matches) return present - PARKING_DISTANCE;
  const middleOfScreen = innerHeight / 2 - journey.getBoundingClientRect().top;
  return Math.min(Math.max(middleOfScreen, 0), present);
}

function flyShip() {
  framePending = false;
  const distance = distanceAtHeight(shipHeight());
  const { x, y } = route.getPointAtLength(distance);
  const behind = route.getPointAtLength(Math.max(distance - 4, 0));
  const ahead = route.getPointAtLength(distance + 4);
  const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI - 90;
  ship.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg)`;

  const uncovered = reducedMotion.matches ? 0 : journey.offsetHeight - y;
  travelled.style.transform = `translateY(${-uncovered}px)`;
  travelledContent.style.transform = `translateY(${uncovered}px)`;

  stops.forEach((stop, index) => {
    stop.classList.toggle('reached', reducedMotion.matches || stopHeights[index] <= y + ARRIVAL_MARGIN);
  });
}

function requestFlight() {
  if (framePending) return;
  framePending = true;
  requestAnimationFrame(flyShip);
}

new ResizeObserver(drawRoute).observe(journey);
addEventListener('scroll', requestFlight, { passive: true });
addEventListener('resize', requestFlight);
reducedMotion.addEventListener('change', requestFlight);
