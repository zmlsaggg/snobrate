# snobrate

**The canon, corrected.** A satirical album archive with a real community rating layer.

## Catalogue

- 100-position historical bottom-chart snapshot based on the RYM list mirrored by ListChallenges, dated 22 November 2022.
- Separate reaction notes from the supplied Laditude playlist. These are personal listener scores, not RYM averages.
- Live album discovery from Apple's iTunes Search API: up to 200 album results per search, with artwork, artist, release date, genre and an Apple Music link.
- Search results are cached in the browser for 30 minutes; requests are paced to stay below Apple's approximate 20-calls-per-minute limit.
- Apple metadata and artwork are presented with a link back to the corresponding Apple Store album page, consistent with Apple's promotional-content guidance.

## Ratings and reviews

The Snobrate community score is the arithmetic mean of accepted visitor ratings on a **0.5–5.0** scale. Each visitor can update their own vote for an album; the latest vote replaces their previous one. Reviews are optional, but when supplied they appear in the album dossier and in **Long Form**.

The satirical House Rule 03 remains active: ratings below **4.0** are rejected. As a result, accepted Snobrate averages are intentionally restricted to 4.0–5.0. The official editor notes are labelled fictional and are not included in the community average.

### Local mode vs. shared mode

Without Supabase credentials, ratings and reviews are stored in the current browser's localStorage. They update the visible average immediately, but are not shared with other visitors.

To enable a shared rating database:

1. Create a free Supabase project.
2. In its SQL Editor, run the complete file `supabase/schema.sql`.
3. In Supabase Authentication settings, enable **Anonymous Sign-Ins**.
4. Open `supabase-config.js` and set `url` to the project URL and `anonKey` to its public anon/publishable key.
5. Commit that file to `main`.

The database uses anonymous Supabase Auth identities, one vote per account per album, and row-level security. Only the public anon/publishable key belongs in the browser. **Never put a Supabase service_role or secret key in this repository.**

## Run locally

Open `index.html` in a browser, or serve this folder:

    python -m http.server 8000

Then visit `http://localhost:8000`.

## GitHub Pages

The workflow at `.github/workflows/pages.yml` deploys the static site to GitHub Pages on every push to `main`. In repository **Settings → Pages**, set the source to **GitHub Actions**. The build validates the JavaScript files and uploads the repository root.

## Project files

- `index.html` — page structure and accessible UI.
- `styles.css` — responsive visual system, artwork and automatic night theme.
- `catalog.js` — historical archive and editorial notes.
- `app.js` — search, sorting, album dossiers, ratings and review feed.
- `community.js` — shared Supabase integration and local fallback.
- `supabase-config.js` — public Supabase URL and anon/publishable key.
- `supabase/schema.sql` — database, RLS policies and aggregate score RPC.
- `favicon.svg` — Snobrate mark.

Snobrate is a fictional parody, not a real music-review authority or a legal privacy policy. It does not import private RYM user ratings or copy RYM user reviews.
