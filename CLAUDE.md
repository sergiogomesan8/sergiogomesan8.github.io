# CLAUDE.md

Sergio's portfolio: an animated space cover where every planet is a section. [README.md](README.md) covers how to run it and where things live. Read [docs/design.md](docs/design.md) before touching anything visual.

## Working with Sergio

- Talk to him in Spanish. Everything in the repo (site copy, code, commits, docs) is in English.
- He decides, you propose: give the realistic options with a recommendation and let him choose. For visual changes, show him screenshots or variants to compare.
- Small steps: finish one section before starting the next.
- His way of working is in [how-i-build-software](https://github.com/sergiogomesan8/how-i-build-software). If the `no-yolo` plugin is installed, use its skills.
- Ask before every commit and every push. **A push to `main` publishes the site.**

## This repo is public

- Every fact about him (jobs, dates, studies, projects, figures) comes from him. Never fill a gap with something made up; leave the section out until he provides it.
- No code, specs, tickets, names or figures from the companies he has worked for.
- No personal data beyond what the page shows, and no photos. The drawing is the only image of him.
- Only link to pages that exist.

## Checks before asking for review

1. `npm run build` type-checks and builds. There are no automated tests yet.
2. Look at the page at 1440x900, 1024x768, 390x844 and 360x640, and in the three sky colours.
3. Check that lock color survives a reload, that the Experience and Projects planets scroll to their sections, that every other planet opens and closes (button and Escape), that a project opens and goes back to the grid, and that nothing moves with `prefers-reduced-motion`.
4. No errors in the browser console.
