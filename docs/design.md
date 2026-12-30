# Design

What makes the cover what it is, and why. Changing anything here is Sergio's call.

## The idea

The page is not a classic home with a menu: it is a small solar system. Sergio sits in the middle and the sections orbit around him as planets. Choosing one travels to it, with its colour spreading from the planet until it fills the screen.

The page is long: the cover is the first screen, and scrolling down slides the sections over it. The first one is the experience, and the Experience planet scrolls to it.

It should look drawn, vivid and slightly futuristic. It should not look childish, like an ad, or like a template with another name on it.

## Approved, leave as is

- **The character**: his face, the teal track jacket with yellow stripes and no brand, grey trousers, moustache and goatee, a silver hoop, no glasses. Sitting with the laptop.
- **The meteor and its fire**: a cratered rock with a hand-drawn flame in six frames. Fire colours only.
- **The three skies**: violet, purple with orange, and blue, each one dark and light, melting into each other in a 96-second cycle. **Lock color** freezes the moment and remembers it.
- **The monster**: it leans in from the left or right edge, moves its tentacles at random and leaves. It stays attached to the edge; its whole body is never shown.
- **Name and role** at the bottom left, links at the top right.
- **Typeface**: Michroma, with a dark outline over the drawings so it always reads.

- **The experience**: a curved route on a night sky with a small planet for each job, years only, oldest first, and a small ship that flies down it towards the present as you scroll. The way travelled lights up in cyan.
- **The projects**: a marketplace on a near-black background, with thin grey borders and blue tags. It is the one place with a grid of cards. Each project has a plain line icon, and choosing it swaps the grid for its page, with a link to GitHub.

## Tried and discarded

- The screen, or a light, following the cursor.
- A black hole, or his name in big letters, in the centre.
- A trail of many colours behind the meteor.
- Washed-out colours.
- For the experience: the meteor and its fire as the line, layers of colour with huge years, one planet in phases along an orbit, and a straight line.
- For the projects: planets as icons or covers, and the details in a window over the grid.
- A Gherkin scenario as the cover. The idea is worth keeping for **How I work**.

## Rules behind the scene

- Orbits lie down on wide screens and stand up on tall ones (`data-layout`), so the planets never leave the screen.
- The scene scales as a whole, but labels never go below 12px.
- Planets pass in front of him in the lower half of the orbit and behind in the upper half.
- Hovering or focusing a planet stops every orbit, so it can always be clicked.
- Animate only `transform`, `opacity` and `offset-distance`. The monster is the exception: a canvas that only draws while it is visible.

## The drawings

`public/art/` holds what the site loads. `art/` holds the vector originals, to edit or animate:

| Original | Notes |
| --- | --- |
| `sergio-sitting.svg` | In pieces: `legs`, `torso`, `arm-left`, `arm-right`, `laptop`, `head`, `eye-left`, `eye-right`. |
| `sergio-standing.svg` | Same pieces plus `hand`, waving. Not on the site yet. |
| `meteor-rock.svg`, `meteor-flame-0…5.svg` | The six frames play in a loop. |
| `monster-body.svg`, `monster-eyelids.svg` | The tentacles are drawn by code in `src/scripts/tentacle.ts`. |

Each WebP is its original rendered at about twice its size on a transparent background; `sergio.webp` also has a soft blue halo. The skies, horizons, planets and rocks were generated as images and have no vector original.
