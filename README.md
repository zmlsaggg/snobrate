# snobrate

**The canon, corrected.** A satirical music archive that rehabilitates records the public has failed to appreciate.

## What is here

- A searchable, sortable 100-album historical chart.
- Individual dossiers and original, fictional board reviews.
- A separate Hall of Fame for protected pop artefacts, including Gummibär.
- Rating controls from 0.5 to 5.0. Ballots below 4.0 are rejected by fictional Rule 03.
- Accepted ballots are stored in the current browser's localStorage.
- A static, responsive frontend with no build step, backend, account system or API key.

## Data provenance

The chart order is based on the archived **Rate Your Music's Top 100 Worst Albums of All Time** list preserved by ListChallenges, attributed there to RYM user Goblinscratch and dated to the week of **22 November 2022**. It is a historical snapshot, not a live RYM export.

The supplied **Laditude — Bottom 100 RYM of all time (Reaction List)** text is treated as a separate listener's reaction log. Where a matching title is present, the dossier may display that listener's personal score as a separately attributed note. It is not presented as RYM's community average.

Some dossiers include separately sourced figures:
- RYM average scores are shown only where a third-party community post explicitly reports a value. They are labelled as reported, not as a verified live RYM export.
- Album of the Year user scores and vote counts are a separate community dataset on a 0–100 scale. They are never represented as RYM scores.
- The board's 10.0 score and reviews are fictional satire written for Snobrate.

## Run locally

Open index.html in a browser, or serve this folder:

    python -m http.server 8000

Then visit http://localhost:8000.

## GitHub Pages

A deployment workflow is included at .github/workflows/pages.yml. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions** once. After that, every push to main deploys the static site automatically.

## Project files

- index.html — page structure and accessible UI.
- styles.css — responsive visual system and typographic cover art.
- catalog.js — historical chart data, score provenance and protected classics.
- app.js — search, sorting, dossiers, policy navigation and local voting.
- favicon.svg — Snobrate mark.

Snobrate is a fictional parody, not an actual music-review authority or a legal privacy policy. It does not import, store or claim to reproduce private RYM user accounts, ratings or reviews.
