# v7 delivery

Development branch: `feat/v7-dual-reading-library`. Base main: `c713dba`, refreshed from origin before delivery and still current. No historical data or import package is changed.

## Changes

- `index.html`, `js/app.js`, `css/app.css`: Read / Library navigation; Lumen, Umbra and paragraph comparison; labeled extensions; click/input word lookup; article/word favorites; searchable Words, Speaking and Expressions; reading mode/paragraph persistence; mobile stacked comparisons; sticky reader toolbar; escaped dynamic content. Existing visual palette and themes retained. Review, Random Review and mastery actions removed.
- `scripts/import-daily.mjs`, new `scripts/validate-reading.mjs`: compatible v1/v2 import, semantic correspondence checks, candidate validation before writes, write lock and caught-error rollback. Existing word/Speaking/Expressions formats remain supported.
- `schema/daily-import-v1.schema.json`: replaces empty file with v1/v2 structural schema.
- `.github/workflows/import-daily.yml`: retains main-push semi-automatic import; processes the full push diff, sorts filenames numerically, serializes imports and passes filenames through environment variables. No schedule or deployment trigger is added.
- New `.github/workflows/test.yml`: read-only regression checks on pull requests/main pushes. No publication steps.
- `tests/regression.test.mjs`, `tests/dom-harness.mjs`, `tests/incremental.mjs`, `tests/fixture-62.mjs` (renamed from fixture-37), `tests/v7-baseline.json`, `tests/import.test.mjs`, `tests/browser.mjs`, `tests/last-run.txt`: updated existing tests and added importer/browser coverage. Baseline hashes normalize LF for Windows/Linux and protect the original historical prefix while permitting later append-only imports. Test article numbering follows the next available issue; fixture text stays clearly TEST ONLY.
- `tests/artifacts/{desktop-read.png,mobile-read.png,desktop.png,mobile.png,results.json}`: real Edge engine screenshots and structured check results, generated in an isolated profile.
- `.gitignore`: ignores transient importer lock only.
- `README.md`, `REGRESSION.md`, `docs/V7-AUDIT.md`, `docs/IMPORT-V7.md`, `docs/V7-DELIVERY.md`: current counts, format contract, validation evidence, limits and recovery instructions.

## Evidence

61 indexes, 60 original bodies, 60 Chinese summaries, 557 words, 86 Speaking Cards and 86 Expressions are preserved. #1 still has its original missing-text notice. `git diff main -- data imports` is empty.

23 automated script/import tests passed (the original 17 plus 6 Schema consistency tests); 98 real Edge engine checks passed at desktop and mobile sizes, including touch emulation. See REGRESSION.md for exact commands and the distinction between browser checks and the DOM model. Browser screenshots were visually inspected. The browser fixture temporarily serves a synthetic next issue (currently #62); it is absent from production files.

## Risks and unverified items

- No real dual-version article exists in the historical dataset. Future real Lumen/Umbra content needs editorial review; matching IDs cannot certify meaning or difficulty.
- Word lookup uses supplied vocabulary only; unknown words show an explicit no-entry message. No network dictionary or account is introduced.
- Favorites remain origin/browser-specific. Existing keys and unrelated favorite entries are preserved; no cross-domain transfer occurs. Restricted storage can prevent persistence.
- Paragraph anchors preserve approximate reading position; substantial font/viewport changes, differing paragraph lengths and disappearing Umbra extensions can change the exact visible sentence.
- Physical iOS Safari / Android Chrome, accessibility tools, OS Auto-theme transitions and production hosting were not tested. Edge mobile emulation is not a physical phone test.
- The live GitHub main import job was not triggered. Local old/new pack imports, ordering, duplicates, candidate validation and simulated write rollback were verified. Interrupted processes can leave a lock/partial files; follow IMPORT-V7.md and recover from Git. Very rapid competing main pushes can still require rerunning the import job against current main; sequence checks fail rather than skip missing issues.
- Node checks ran locally on Node 24.22.3; CI is configured for Node 22, matching the existing importer workflow. Remote CI status must be assessed separately.

## Rollback

Before merge, close the PR or stop using this branch; main is untouched. The initial implementation has three separate stage commits: import/contract, reader/Library, validation/documentation.

After a future merge, use a new rollback branch and revert the PR's merge commit (`git revert -m 1 <merge-sha>`), or revert the stage commits and subsequent follow-up commits in reverse order if merged without a merge commit. Do not reset main or force-push. Review the rollback before merging. Keep later real `data/` and `imports/` changes; this PR has no data edits to reverse.

Do not clear localStorage: v6/v7 share the same favorite keys. The additional `del-reader-v7` key is harmless to the old app and can remain. The original `del-word-states` key was untouched, so the previous app can still read it. Rollback must not delete favorite data.

## Schema and keyboard follow-up

The existing PR now also includes shared structural validation using the published JSON Schema and pinned Ajv 8.20.0 as a Node tooling dev dependency. `package.json`/`package-lock.json`, `scripts/validate-pack.mjs`, `tests/import-harness.mjs` and `tests/schema-consistency.test.mjs` were added; the import/regression workflows install tooling with `npm ci --ignore-scripts`. Browser scripts have no npm dependency. Semantics remain in the CLI. v1 may omit reading but may not supply null; Lumen may not declare extension. Both rules are now consistent in Schema and CLI.

Body word buttons now participate in normal Tab order and retain native Enter/Space activation. Focus styling appears only during keyboard use; lookup focuses its Close button, Escape restores the original word without scrolling, and modes/reader close clear obsolete lookup origins. These changes cover legacy, Lumen, Umbra and comparison. Pointer and touch behavior remain covered by the full browser regression.

The follow-up changes `js/app.js`, `css/app.css`, schema/import validation, the import test harness, browser tests/artifacts, tooling manifests, workflows, README and verification/import/delivery documentation. Historical `data/` and `imports/` remain unchanged, as do GitHub Pages settings. Physical phones and screen readers remain unverified.

No automatic merge, production deployment or scheduled publishing has been performed.
