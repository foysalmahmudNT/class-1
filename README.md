# Bengali Wedding Invitation — Pixel-Accurate Recreation

A faithful, scroll-driven reconstruction of the Bengali digital wedding invitation
(inspired by the nimontron.com / নিমন্ত্রণ wedding-card style). Built as a real,
independently implemented website — **not** a video embed or generic template.

## Tech stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/) (v3)
- [GSAP](https://gsap.com/) + [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger)
- Inline [SVG](https://developer.mozilla.org/en-US/docs/Web/SVG) illustrations
- [Lucide React](https://lucide.dev/) (available, used where required)

No random images from the internet — every illustration (bride, groom, heart,
envelope, postbox, bicycle, floral ornaments) is hand-drawn inline SVG in a
consistent traditional Bengali wedding style.

## What the page contains (in order)

1. Illustrated opening wedding invitation / envelope card (with wax seal,
   stitching, bride & groom peeking out)
2. Decorative opening transition
3. Animated bride & groom illustrations (side-in entrance + gentle float)
4. Main wedding announcement heading in Bengali
5. Couple's names + wedding date / time / venue
6. Romantic heart-drawing animation (SVG `stroke-dashoffset`)
7. Tall elegant invitation card with Bengali text & floral corner ornaments
8. Additional illustrated couple scenes
9. Countdown (days / hours / minutes / seconds, Bengali labels)
10. Wedding location section with traditional illustrations
11. Wedding announcement section with call-to-action button
12. Postal-letter / red postbox illustration
13. RSVP form (name field + attendance choices) with validation
14. Submission confirmation message
15. Final bride & groom bicycle scene + closing message

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the local URL (default http://localhost:5173)

# Production build
npm run build
npm run preview
```

## Sound / music

A sound on/off toggle is included in the header. No audio file is bundled
(per the "no random assets from the internet" rule), so the toggle is wired and
ready — point it at your own audio file in `App.tsx` if you want background
music.

## RSVP (frontend-only demo)

The RSVP form validates the name and attendance choice, then shows a
confirmation message. **No backend is configured**, so nothing is saved to a
database. To connect a real backend, send the `{ name, attendance }` payload
(see `src/components/sections/RSVPSection.tsx`) to your RSVP endpoint and show
the same confirmation on success.

## Content transparency

The exact Bengali wording, couple names, date/time, and venue below are
representative authentic wedding-invitation copy reconstructed in the nimontron
style, because the source video could not be inspected directly.

Update them in **`src/data/weddingData.ts`** to match your reference video:

- `WEDDING_DATE` — ISO date/time used by the countdown (default `2027-01-10T19:00:00+06:00`)
- `WEDDING.couple.bride` / `.groom` — names
- `WEDDING.announcementHeadline / Subhead / Meta` — announcement copy
- `WEDDING.invitationBody` — tall invitation card text
- `WEDDING.countdownLabel` / `countdown.{days,hours,minutes,seconds}`
- Venue, RSVP, and closing copy throughout

## Responsive design

- Portrait-oriented composition preserved on all devices.
- Mobile: full-width sections that fill the viewport.
- Desktop: the invitation stays a centered portrait column (max ~430px) rather
  than being stretched across the screen.
- Illustrations use inline SVG (no stretching/cropping); typography and spacing
  are responsive via Tailwind.

## Features that could not be reproduced exactly

Without direct access to the reference video, the following could not be
verified pixel-for-pixel and should be confirmed against your recording:

- Exact Bengali wording / line breaks in each section
- Exact wedding date & time (countdown target)
- Precise animation timings, easing, and per-section scroll offsets
- The specific illustration poses used in each scene (several original SVG
  poses were created to match the style)

Update `src/data/weddingData.ts` and the GSAP values in each section to match
your video exactly.

## License

Educational reconstruction. The nimontron brand, templates, artwork, and code
remain the property of নিমন্ত্রণ (nimontron.net). This project is an
independently coded interpretation and does not include any assets extracted
from nimontron.
