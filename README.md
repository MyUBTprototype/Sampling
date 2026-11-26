# UBT Activities (MyUBT prototype)

Next.js (App Router, TypeScript) implementation of the UBT Activities platform design. The UI is built mobile-first and renders as a centred phone-width column on larger screens.

> Concept prototype. All events, names, dates and numbers are sample content. Values in `[square brackets]` are placeholders the design leaves open.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000  (redirects to /activities)
npm run build
npm run typecheck
```

## Screens built so far

| Design screen | Route | Source |
| --- | --- | --- |
| S1 · Activities Home | `/activities` | `app/activities/page.tsx` |
| S2 · Browse activities | `/activities/browse` | `app/activities/browse/` |
| S4 · Activity details | `/activities/[slug]` | `app/activities/[slug]/page.tsx` |

Browse supports live search and category chips. The "Filtered by" chips are removable but display-only until the Filters screen (S3) exists.

Only **UBT Engineering Day 2027** has full detail content in the design. The other activities show the information the design provides (title, tags, organizer, date) and hide the sections that have no content.

## Structure

```
app/            routes (layout, globals.css = design tokens + component styles)
components/     Screen frame, Header, BottomNav, AssistantFab, Tag, DateBadge,
                PhotoPlaceholder, SearchBar, BookmarkButton, Icon
lib/            activities.ts (sample data), routes.ts (route table), student.ts
```

- **Design tokens** are CSS variables at the top of `app/globals.css` (navy `#1B2768`, accent `#9B2447`, teal `#1E7F96`, Open Sans body, Tinos wordmark).
- **Routes**: every link goes through `lib/routes.ts`. Screens that are not built yet point at `#`; change the value when you add the screen.
- **Screen** wraps every page with the sticky header, bottom tab bar and optional floating assistant button.

## Remaining screens

Filters (S3), Register (S5), Apply (S6), Ask a question (S7), My applications (S8), Suggest an activity (S9), Notifications (S10), the Doctor flow (D1-D8), the assistant (A1-A8), Calendar and proposals (C1-C3, P1-P3), Achievements (M1-M4) and Trips & Travel (T1-T4, E1-E2).
