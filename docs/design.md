# Design

What makes the cover what it is, and why. Changing anything here is Sergio's call.

## The idea

The page is not a classic home with a menu: it is a small solar system. Sergio sits in the middle and the sections orbit around him as planets. Choosing one travels to it, with its colour spreading from the planet until it fills the screen.

The page is long: the cover is the first screen, and scrolling down slides the sections over it. First the experience, then the projects and then how he works, and their planets scroll to them. It is all one sky: the painted sky of the cover stays behind the whole page, in its three colours. Scrolling down, the cover fades and a dark veil falls so the text reads, with no edge between sections.

It should look drawn, vivid and slightly futuristic. It should not look childish, like an ad, or like a template with another name on it.

## Approved, leave as is

- **The character**: his face, the teal track jacket with yellow stripes and no brand, grey trousers, moustache and goatee, a silver hoop, no glasses. Sitting with the laptop.
- **The meteor and its fire**: a cratered rock with a hand-drawn flame in six frames. Fire colours only. It crosses the sky now and then instead of staying.
- **The rocks**: one drifts by now and then, taking turns with the meteor.
- **The orbits**: evenly spaced dots, bright in front of him and faint behind.
- **The three skies**: violet, purple with orange, and blue, each one dark and light, melting into each other in a 96-second cycle, under a dark veil so he, the planets and the name stand out. **Lock color** freezes the moment and remembers it.
- **The monster**: it leans in from the left or right edge, moves its tentacles at random and leaves. It stays attached to the edge; its whole body is never shown.
- **Name and role** at the bottom left, menu at the top right. The menu stays on screen all the way down and underlines the current section. On phones, GitHub and LinkedIn are icons.
- **Typeface**: Sora, semibold in the headings. Only the labels of the planets have a dark outline, because they pass over the drawings; the name and the role have none.

- **The experience**: a thin, plain line going down, newest first, with a small dot for each company and its years on the left. No glow, no gradients: it must not look like a video game. Each company is one stage, named by its logo in its own colours on a small plate, with one wide card, built like the ones in the projects, even when he had more than one position there: the positions go inside, each with its own years. A sentence sums up each position and "Read more" opens the rest. Up to 760px the line moves to the left edge and the years go above each card.
- **The projects**: a marketplace on the same sky, with cards of soft glass: a faint white, no border, round corners and the sky blurred behind, with white text and no neon. The experience shares the look of its cards, and so does the page of each project. Each project has a plain line icon, and choosing it swaps the grid for its page, with a link to GitHub and to the guides that explain its ideas.
- **How I work**: a short shelf of guides, with the same cards as the projects. Each guide is a page of its own, so it can be shared: an article on one sheet of soft glass, with a diagram that carries the idea, a short text and a link to a document in `how-i-build-software` written for people, never to a skill, which is written for the agent. On phones its link is left out of the menu, because only two fit.

## Tried and discarded

- The sky at full brightness with the meteor and the rocks always there: everything asked for attention at once.
- For the orbits: thick glowing lines, thin lines, and a trail behind each planet.
- Two or four orbits on phones: narrow ovals that left him and the planets small.
- The screen, or a light, following the cursor.
- A black hole, or his name in big letters, in the centre.
- A trail of many colours behind the meteor.
- Washed-out colours.
- Michroma as the typeface: square and very wide, it looked like the menu of a video game.
- For the experience: the meteor and its fire as the line, layers of colour with huge years, one planet in phases along an orbit, a straight horizontal line, a glowing line or bar, a curved route with planets and a ship that flew down it, a dotted orbit, a constellation, and one job at a time in big letters.
- For the projects: planets as icons or covers, the details in a window over the grid, and a near-black background with grey borders, on its own screen.
- For the cards: translucent purple with a border and cyan text, which looked like the panels of a video game, and no cards at all.
- For How I work: a section with his principles, numbered steps or his design principles next to SOLID. They read as documentation, not as a part of the portfolio.
- For the sections: a flat night with plain purple shapes, which looked like another site next to the cover.
- Between sections: a purple wave cutting the cover, the stars fading into near-black, and the curved surface of a planet.
- A Gherkin scenario as the cover. The idea is worth keeping for **How I work**.

## Rules behind the scene

- Wide screens have four orbits lying down. Tall ones have a single one standing up, shared by the four planets (`data-layout`), so they never leave the screen.
- On phones held sideways (`data-short`) the menu moves to the bottom right, away from the planets.
- The label sits below its planet in front of him and above it behind him, so his head never hides it.
- The meteor and the rocks never come out while the monster is there, and none of them does with reduced motion.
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
