# JD's Muscle Flex Gym — Landing Page

Marketing landing page for **JD's Muscle Flex Gym ("Temple of Gains")** in Tiaong, Quezon.
Dark, industrial look; built to convert walk-ins and Facebook messages.

## Stack

- **React 18** + **Vite**
- **Tailwind CSS** (design tokens mapped to CSS custom properties)
- **Framer Motion** for scroll reveals and micro-interactions
- **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Project layout

```
src/
  index.css              design tokens (colors, type, spacing) + base styles
  fonts.css              self-hosted @font-face (Anton, Bebas Neue, Barlow, Teko)
  fonts/                 woff2 files
  lib/
    site.js              contact, hours, pricing, reviews — edit copy here
    flavors.js           smoothie flavors + colors
    scroll.js            smooth-scroll helper
  components/
    ui/                  Button, Badge, Card, StatDisplay, HoursTable,
                         TestimonialCard, Avatar, Photo, Reveal, SmoothieCup…
    sections/            Nav, Hero, WhyTrain, Coaching, Pricing, SnackBar,
                         Testimonials, Visit, FinalCTA, Footer
  assets/img/            photography
```

## Editing content

Almost everything the gym might change lives in [`src/lib/site.js`](src/lib/site.js):
contact details, weekly hours, membership plans, and reviews. Smoothie flavors and
colors are in [`src/lib/flavors.js`](src/lib/flavors.js).

## Things to confirm before launch

- **Membership prices** in `src/lib/site.js` are sensible starting numbers, not
  confirmed rates. Swap in the real pricing.
- **Photography** in `src/assets/img/` is licensed stock (see `CREDITS.md`). Replace
  with real photos of the gym when available — the `Photo` component and file names
  make this a drop-in swap.
- **Smoothie cups** are drawn in SVG (`SmoothieCup`), not photos — transparent canvas,
  scalable, animated.

## How the buttons behave

There is no online payment, so membership/plan CTAs open the gym's Facebook page
(that's where sign-ups happen). Navigation and hero CTAs smooth-scroll to the
relevant section; "Message" and "Directions" open Facebook and Google Maps.
