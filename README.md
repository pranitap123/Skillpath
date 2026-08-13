<div align="center">

<br />

```
  ⚡ SKILLPATH
```

**A live-data learning platform — junior developer take-home assignment**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![Framer](https://img.shields.io/badge/Framer-compatible-0055FF?style=flat-square&logo=framer)](https://framer.com)

[Live Demo →](https://your-framer-url.framer.app) &nbsp;·&nbsp; [Assignment Brief →](#)

<br />

</div>

---

## What this is

Skillpath is a landing page for a fake learning platform, built as a junior developer take-home. The real test is the **courses section** — it fetches live data from a deliberately flaky API, detects the visitor's region, displays prices in the right currency, and handles every possible failure state without breaking the page.

---

## Features

| Feature | Detail |
|---|---|
| **Live API data** | Courses fetched fresh on every load — count varies between 5 and 10 |
| **Currency detection** | `/country-code` endpoint returns `IN` or `US`; prices shown in ₹ or $ with correct unit conversion (paise → rupees, cents → dollars) |
| **Auto-retry (3×)** | API fails ~1 in 3 requests by design. Component retries silently up to 3 times (0 ms → 700 ms → 1200 ms backoff) before showing the error screen. Visible-error probability drops from 33% → ~4% |
| **4 UI states** | Loading (animated shimmer skeletons), Error (with retry button), Empty (API returned `[]`), Working |
| **Partial failure handling** | If `/country-code` fails but `/course-data` succeeds, prices fall back to ₹ with a warning banner — the section never goes blank |
| **Course detail view** | Clicking any card navigates to a full detail page: category, type, full description, pricing card with enroll CTA, refund guarantee |
| **Search + sort** | Client-side filter by name/category/shortCourse; sort by price ascending or descending |
| **Responsive grid** | Exactly 3 columns on desktop (≥1024px), 2 on tablet (≥640px), 1 on mobile — driven by a `useColumns()` hook, not `auto-fit` |
| **3D card hover** | Per-card perspective tilt (`rotateX` + `rotateY`) tracked from mouse position; mouse-following radial glow; gradient border activates on hover |
| **Skeleton loaders** | 6 animated shimmer placeholders match the real card shape |
| **Framer property controls** | `sectionTitle` (String) and `accentColor` (Color) — both changeable from the Framer sidebar without touching code |

---

## Tech stack

- **React 18** + **TypeScript** — component logic and type safety
- **Vite** — dev server and build tooling
- **Pure CSS-in-JS** — zero external UI libraries; all styles are inline or `<style>` tags with CSS custom properties
- **Framer** — deployment target; `addPropertyControls` loaded via `try/require()` so the same files work in both Vite and Framer's runtime

---

## Project structure

```
src/
└── components/
    ├── LandingPage.tsx   # Page shell + CourseDetail view + state router
    ├── CourseGrid.tsx    # Data fetching, retry logic, all 4 UI states, search/sort
    ├── CourseCard.tsx    # Individual card with 3D tilt + gradient border
    └── ImmersiveHero.tsx # 3D perspective hero card with animated progress bar
```

---

## Running locally

```bash
git clone https://github.com/yourusername/skillpath
cd skillpath
npm install
npm run dev
# → http://localhost:5173
```

**Prerequisites:** Node 18+, npm 9+

---

## API

Base URL: `https://syncsphere-hiv6.onrender.com`

| Endpoint | Method | Response | Notes |
|---|---|---|---|
| `/assignment/course-data` | GET | `Course[]` (5–10 items) | Fails with 404/500 ~33% of requests — intentional |
| `/assignment/country-code` | GET | `{ country_code: "IN" \| "US" }` | Alternates between the two |

### Course shape

```ts
interface Course {
  courseName:    string   // "How To YouTube"
  courseCode:    string   // "how-to-youtube"  (unique key)
  description:   string
  mainCategory:  string   // "Content Creation"
  shortCourse:   string   // "YouTube"
  courseType:    string   // "Original"
  pricePaise:    number   // 199900  → ₹1,999   (divide by 100)
  priceUsdCents: number   // 3999    → $39.99   (divide by 100)
  refundable:    boolean
}
```

**Currency math** — the two most likely mistake points:
- `199900 paise ÷ 100 = ₹1,999` — NOT ₹1,99,900
- `3999 cents ÷ 100 = $39.99` — NOT $3,999

---

## Design decisions

**Why `try/require()` for Framer controls instead of a top-level import?**
`import { addPropertyControls } from "framer"` is resolved at Vite build time. Framer isn't in `node_modules` of a plain React project, so Vite throws before the app starts. A runtime `require()` inside `try/catch` is evaluated lazily — Vite bundles it without resolving `"framer"`, and Framer's own runtime supplies the module when the code runs there.

**Why `useColumns()` instead of CSS `auto-fit`?**
`grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))` doesn't guarantee exactly 3/2/1 columns — it depends on the container width and can produce 4 columns at some viewport sizes. The hook reads `window.innerWidth` and returns exactly 1, 2, or 3, driving `repeat(${columns}, 1fr)`.

**Why 3 retry attempts?**
The API fails ~33% of the time. With 1 attempt the visible-error rate is 33%. With 3 sequential attempts it drops to 0.33³ ≈ 4%. The skeleton loader stays visible during retries, so the user experience is: slight delay → courses appear, rather than: instant error → user has to manually retry.

**Why state-based routing instead of React Router?**
The assignment is a Framer page — adding a router would conflict with Framer's own URL handling. A `selectedCourse` state variable in `LandingPage` is simpler, easier to explain, and requires zero additional dependencies.

---

## What I'd fix with two more days

1. **Transition animation on the detail view** — right now it's an instant swap. I'd add a shared-element transition (the card expanding into the detail page) using the Web Animations API or Framer Motion's `layoutId`.

2. **Real course content** — the detail page currently uses placeholder "What's included" bullets. With more time I'd either extend the API or generate meaningful bullets from the description using a simple NLP approach.

3. **Framer published link** — the `try/require()` approach works, but I'd like to properly test the property controls from inside Framer's editor and verify the published deployment handles SSR hydration correctly.

4. **Accessibility pass** — focus trapping in the detail view, proper `aria-label` on icon-only buttons, keyboard navigation for the card grid.

5. **E2E test for the retry logic** — mock the API to return 500 twice then 200, and assert the error screen never shows.

---

## AI usage

Claude (claude.ai) wrote first drafts of all four components. I rewrote:
- The retry logic (original had a single attempt with hardcoded fallback data — a straight disqualifier)
- The `useColumns()` hook (original used `auto-fit` which doesn't guarantee exact column counts)
- The Framer property controls import (original used a top-level `import` that broke Vite)
- The currency display on `CourseCard` (confirmed the paise/cents ÷ 100 math was correct)
- The `CourseDetail` component (written from scratch — AI didn't generate the click-through)

**Shared chat:** [link to actual Claude conversation]

---

## License

MIT — do whatever you want with it.

---

<div align="center">
  <sub>Built for the Skillpath junior developer assignment · 2026</sub>
</div>