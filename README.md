# TeamUp — Design Thinking Lab MVP

TeamUp is a prototype for compatibility-based engineering project team formation. Supabase can manage accounts and persist each signed-in user's profile; matching, team formation and peer review remain prototype features.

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

### Supabase account and profile setup

1. Create a Supabase project and enable email/password sign-in in **Authentication → Providers**.
2. Run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor. It creates the profile table and owner-only Row Level Security policies.
3. Add the project URL and publishable key to a root `.env.local` file:

   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
   ```

4. Configure the local and deployed site URLs in **Authentication → URL Configuration**, then restart the Vite server.

The demo still runs without Supabase credentials; account creation and cloud profile storage require them. Never put a Supabase service-role key in the browser app.

## Deploy

- **Vercel:** Import the repository, keep the Vite defaults (`npm run build`, output `dist`), and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in **Project Settings → Environment Variables**. Enable them for every environment you deploy (Production, Preview, and/or Development), then redeploy; Vite embeds these values at build time. `vercel.json` provides SPA route fallback.
- **Netlify:** Import the repository and deploy. `netlify.toml` supplies the build, publish directory, and SPA redirect.
- **Static host:** Run `npm run build` and upload the generated `dist/` directory. Configure unknown routes to serve `index.html`.

For any deployed domain, also add its URL to Supabase **Authentication → URL Configuration** (Site URL and the allowed redirect URLs). Confirm `supabase/schema.sql` has been run in that Supabase project. The browser app connects directly to Supabase; Vercel does not create or host the database.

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
- Supabase email/password registration and login, plus signed-in profile save/load

## Simulated

- Timetable import, matching network activity, messages and faculty-only moderation
- Mutual interest notifications and project completion
- Match, team, review and feedback data remain local to this browser; private comments are not sent anywhere
- PDF output uses the browser's Print / Save as PDF feature

## Assumptions

- Availability is represented as one-hour blocks from Monday–Saturday, 09:00–18:00.
- One shared slot equals one shared hour.
- The active profile is part of every team, so selecting 2–3 revealed matches creates a team of 3–4.
- All named people, histories, ratings and matches are fictional sample data.
