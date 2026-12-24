# Daily English Library v7

A static HTML/CSS/JavaScript private reading library. No build, account, database or browser runtime dependency.

Open `index.html` with its adjacent `css`, `js`, and `data` folders, or serve the folder over HTTP. Node 22+ and `npm ci --ignore-scripts` are needed for import/test tooling only. The pinned Ajv development dependency validates the published JSON Schema; no package is loaded by the webpage.

Read contains the article archive, search, saved articles, and reader. Library contains searchable Words, Speaking Cards and Expressions. The existing card palette, light/dark/Auto themes and Reading Lamp B remain. Review, Random Review and mastery controls have been removed.

The base dataset contains 61 article indexes, 60 English bodies and 60 Chinese summaries (#1 remains unavailable), 557 terms, 86 Speaking Cards and 86 Expressions. This upgrade leaves all four historical data files byte-for-byte unchanged.

New dual articles open in Lumen by default. Readers can choose Umbra or paragraph comparison, look up words using the existing vocabulary (click, or Tab then Enter/Space; Escape returns focus to the word), save words/articles and resume their mode and paragraph position. Legacy articles display their original body without mode controls. Mobile comparison stacks each corresponding pair.

Existing favorites continue to use `del-saved` and `del-saved-articles`. `del-word-states` remains untouched. Reading positions/modes use `del-reader-v7`; theme uses `readingTheme`. All storage remains specific to the same browser and origin. Changing the deployment domain does not transfer favorites.

The [v7.1 historical pilot](docs/HISTORICAL-EDITORIAL-PILOT.md) contains eleven edited readings over twenty-six original source IDs. The original versions remain accessible from the reader.

Import instructions and a test-only format example: [docs/IMPORT-V7.md](docs/IMPORT-V7.md).

```sh
npm ci --ignore-scripts
node scripts/import-daily.mjs imports/daily-062.json
node scripts/import-daily.mjs imports/daily-062.json --write
npm test
```

The existing main-push import Action is retained. It reads changed packs in numeric filename order and commits data after successful validation. No scheduled publication or deployment is introduced. This upgrade must be reviewed and merged separately.

Real-browser regression on Windows with installed Edge (or set `EDGE_PATH`):

```sh
node tests/browser.mjs
```

This uses an isolated temporary profile, a local test server and synthetic article #62 served only by that test server. It writes screenshots/results under `tests/artifacts`. Never use the test server as a production server. See [REGRESSION.md](REGRESSION.md) and [delivery notes](docs/V7-DELIVERY.md) for verification limits and rollback.
