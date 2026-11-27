# TeamUp — Design Thinking Lab MVP

TeamUp is a clickable, front-end-only prototype for compatibility-based engineering project team formation. It uses anonymous discovery, mutual reveal, team-risk checks, a generated charter and a peer-review loop.

## Run locally

### Requirements

- Node.js 20 or newer
- npm (included with Node.js)

### Libraries

The project dependencies are declared and locked in `package.json` and `package-lock.json`.

- **React** and **React DOM** — user interface
- **React Router** — client-side routing
- **Recharts** — charts and data visualization
- **Lucide React** — icons
- **Vite** and **@vitejs/plugin-react** — development server and production bundling
- **TypeScript** — static typing
- **Tailwind CSS**, **PostCSS** and **Autoprefixer** — styling
- **Vitest** — unit tests
- **@types/react** and **@types/react-dom** — React type definitions

Install the dependencies and start the development server:

```bash
npm install
npm run dev
```

Open the URL printed by Vite. To verify the project:

```bash
npm test
npm run build
npm run preview
```

## Deploy

- **Vercel:** Import the repository, keep the Vite defaults (`npm run build`, output `dist`), and deploy. `vercel.json` provides SPA route fallback.
- **Netlify:** Import the repository and deploy. `netlify.toml` supplies the build, publish directory, and SPA redirect.
- **Static host:** Run `npm run build` and upload the generated `dist/` directory. Configure unknown routes to serve `index.html`.

## Implemented

- Persona login and five-stage profile builder with skill ratings, SGPA, work style, timetable grid, privacy and review
- Pure pair/team compatibility engine with transparent weights and Vitest unit tests
- Ranked anonymous matches, filters, breakdowns, explanations and private interest state
- Mutual reveal, neutral “Not now” state and demo controls
- EL team builder with radar chart, risk flags, charter, clipboard and print/PDF support
- Post-project peer review with before/after reliability
- Editable validation log, CSV export and global quick-feedback capture
- Guided six-step demo, responsive navigation, accessible labels and keyboard focus
- Browser persistence and seed-data reset through `localStorage`

## Simulated

- Authentication, timetable import, matching network activity, messages and faculty-only moderation
- Mutual interest notifications and project completion
- Reliability updates are local to this browser; private comments are not sent anywhere
- PDF output uses the browser's Print / Save as PDF feature

## Assumptions

- Availability is represented as one-hour blocks from Monday–Saturday, 09:00–18:00.
- One shared slot equals one shared hour.
- The active profile is part of every team, so selecting 2–3 revealed matches creates a team of 3–4.
- All named people, histories, ratings and matches are fictional sample data.
