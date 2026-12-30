# sergiogomesan8.github.io

My portfolio, drawn as a small solar system: every planet is a section, and I am in the middle.

Built with [Astro](https://astro.build) and published on GitHub Pages.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks and builds into dist/
```

## Where things live

| To change | Go to |
| --- | --- |
| Name, role and links | `src/data/profile.ts` |
| Planets and sections | `src/data/destinations.ts` |
| Experience | `src/data/experience.ts`, and `src/scripts/journey.ts` for the ship and its route |
| Projects | `src/data/projects.ts` |
| Menu | `src/components/Navigation.astro`, and `src/scripts/current-section.ts` for the section it marks |
| Orbits | `src/lib/orbits.ts` |
| Sky colours and their timing | `src/styles/global.css` |
| The monster | `src/scripts/monster.ts`, `src/scripts/tentacle.ts` |
| The meteor and the rocks | `src/scripts/visitors.ts` |
| Drawings | `public/art/`, with the vector originals in `art/` |

The reasons behind the design are in [docs/design.md](docs/design.md).

## How it behaves

- The sky travels through three colours in 96 seconds. **Lock color** freezes it and remembers the choice.
- Hovering or focusing a planet stops the orbits; selecting it travels to its section.
- Scrolling down from the cover, the same sky darkens, a small ship flies through my experience, and my projects come next.
- With "reduce motion" turned on in the system, everything stays still.

## Deploy

Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`.
