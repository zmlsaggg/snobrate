# snobrate

**The canon, corrected.** A compact music-rating parody about records that deserve a more generous cultural reception.

Snobrate borrows the visual language of editorial music databases: a ranked register, track dossiers, long-form criticism and a deliberately overconfident board of review. Its house rule is part of the joke: submitted scores below **4.0 / 5.0** are rejected, with a link to the relevant clause in the fictional policy.

## What is here

- Ranked track register with search and year / artist sorting.
- Individual track dossiers with original, fictional critical writing.
- Long-form review index and a protected Hall of Fame.
- Rating controls from 0.5 to 5.0. Ballots below 4.0 are rejected; accepted votes are stored in the current browser's localStorage.
- Responsive editorial layout. No framework, build step, account system, API key or backend required.

## Catalogue note

The starter catalogue is a **curated parody selection** of familiar novelty-pop and internet-era releases. It is not a verified export of Rate Your Music's all-time bottom chart, and Snobrate does not reproduce RYM user ratings, reviews or database records. The critical essays and the official 10.0 scores are original fictional content written for this project.

## Run locally

Open index.html in a browser, or serve the folder with any static file server:

    python -m http.server 8000

Then visit http://localhost:8000.

## GitHub Pages

In the repository, open **Settings → Pages** and choose **Deploy from a branch**, then select **main** and **/(root)**. The site is plain static files, so no build command or output directory is needed.

## Project files

- index.html — page structure and accessible UI.
- styles.css — responsive visual system and custom typographic cover art.
- app.js — catalogue, search, sorting, dossiers, policy navigation and local voting.
- favicon.svg — Snobrate mark.

## Scope

This is a fictional satire, not an actual music-review authority or a legal privacy policy. Ratings live only in the browser where they are submitted; there is no shared community score or server-side account system in this edition.
