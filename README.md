# snobrate

**The canon, corrected.** A satirical album archive with a community-rating layer.

## Catalogue

- The complete 100-position historical **RYM Bottom 100** snapshot by RYM user Goblinscratch, mirrored by ListChallenges and dated 22 November 2022.
- A separate 73-entry low-score index, combining RYM weighted scores / user counts, AOTY user scores / review counts, and AOTY critic scores / critic-review counts.
- The supplied Laditude reaction log is displayed only as that listener's personal reaction, never as a RYM community average.
- Live album discovery from Apple's iTunes Search API: up to 200 album results per search, with artwork, artist, release date, genre and an Apple Music link.
- Apple metadata searches are cached for 30 minutes and paced to stay under Apple's approximate 20-calls-per-minute guidance.

The chart order, RYM score snapshots, AOTY user scores, AOTY critic scores and Laditude reactions are **separate datasets**. The first is a November 2022 RYM chart snapshot; the numeric scores come from third-party historical tables, not a live RYM export. AOTY user score and critic score both use a separate 0–100 scale; their review counts refer to different populations. Snobrate's own score is independent from all of them.

## Ratings and reviews

The Snobrate community score is the arithmetic mean of accepted visitor ratings on a **0.5–5.0** scale. Each visitor can update their own vote for an album; the new vote replaces their previous one. Reviews are optional, but when supplied they appear in the album dossier and in **Long Form**. Editorial notes on the historical chart are labelled fictional and do not affect the community average.

The satirical House Rule 03 remains active: ratings below **4.0** are rejected. Consequently accepted Snobrate averages are intentionally restricted to 4.0–5.0.

### Local mode vs. shared mode

Without Supabase credentials, ratings and reviews are stored in the current browser's localStorage. They update that browser's average immediately, but are not shared with other visitors.

To enable a shared rating database:

1. Create a Supabase project.
2. In its SQL Editor, run the complete file `supabase/schema.sql`.
3. In Supabase Authentication settings, enable **Anonymous Sign-Ins**.
4. Open `supabase-config.js` and set `url` to the project URL and `anonKey` to its public anon/publishable key.
5. Commit that file to `main`.

The database uses anonymous Supabase Auth identities, one vote per account per album, and row-level security. Anonymous identities are tied to the visitor's browser session; clearing browser storage or switching devices may result in a new identity. Only the public anon/publishable key belongs in the browser. **Never put a Supabase service_role or secret key in this repository.** Consider enabling CAPTCHA / Turnstile to protect anonymous sign-up.

## Run locally

Open `index.html` in a browser, or serve this folder:

    python -m http.server 8000

Then visit `http://localhost:8000`.

## GitHub Pages

The workflow at `.github/workflows/pages.yml` deploys the static site to GitHub Pages on every push to `main`. In repository **Settings → Pages**, set the source to **GitHub Actions**. The build validates the JavaScript files and uploads the repository root.

## Project files

- `index.html` — page structure and accessible UI.
- `styles.css` — responsive visual system, artwork and automatic night theme.
- `catalog.js` — historical RYM archive, third-party user/critic score snapshots and expanded low-score index.
- `app.js` — search, sorting, album dossiers, ratings and review feed.
- `community.js` — shared Supabase integration and local fallback.
- `supabase-config.js` — public Supabase URL and anon/publishable key.
- `supabase/schema.sql` — database, RLS policies and aggregate score RPC.
- `favicon.svg` — Snobrate mark.

Snobrate is a fictional parody, not a real music-review authority or a legal privacy policy. It does not import private RYM accounts or copy RYM user reviews.
