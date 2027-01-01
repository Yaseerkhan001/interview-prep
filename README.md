# Interview prep

A small web app for preparing for interviews at Porter, Amazon and Omnicom: a day-by-day plan, study topics, likely questions and a timed mock interview.

The questions and interview rounds come from general knowledge. They are not a confirmed or leaked list.

## Run it

There is no build step. From this folder:

    python3 -m http.server 8000

Then open http://localhost:8000.

## Files

- `packs.js`: all topics and questions. Add a company to `COMPANIES`, a job to `ROLES`, and one case per pair to `CASES`. Do not rename existing ids, because saved progress uses them.
- `app.js`: the app.
- `index.html`: the page and its styles.

## What works where

On a normal website, progress is saved only in the browser you use, and you score your own mock interviews against a guide. Follow-up questions, scoring by Claude, job description questions, voice and saving to an account work only when the app runs as a Claude artifact.
