# Historical editorial pilot v7.1

The historical catalog still contains all 61 original numbered entries. The reader overlays the three editions below and presents each group once. Six aliased entries bring the Read list to 55 cards. The original `data/` and `imports/` files, including the missing-body notice for #1, are preserved.

| Read entry | Original sources |
| --- | --- |
| #3 The Language of Price | #3, #13, #33, #53 |
| #23 The Cost of Choice | #23, #41 |
| #47 The Productivity Paradox | #47, #54, #58 |

The supplied draft is transcribed in `editorial/pilot-v7.1.js`. The recorded source blob is `68c99e35825819fbe8614506b004d7dff5db0ce5`. A regression test compares it with the original LF-normalized archive prefix. `js/historical-editorial.js` validates source references, unique groups and paragraph IDs before building the overlay. If validation fails or the pilot data script is absent, the page falls back to the original catalog. This mechanism runs separately from the daily CLI, Schema and import workflow.

Search accepts an exact historical number such as `#41` and the original titles. The existing reader includes links to the complete archival versions at the end of each edited article. `#article-41` or `#41` opens the canonical #23 edition while keeping the alias in the URL. `#article-41/legacy` opens original #41. Add `/p3` or `/extension-1` to an edition URL to open a specific paragraph. `#article-41/legacy/legacy-2` and `#article-41/legacy-2` open an original paragraph. The pre-pilot site opened articles by number in the page without a URL router.

The Saved list combines favorited IDs within each group. Opening an edition leaves existing favorite keys untouched. Explicitly unsaving an edition sets the group's currently saved keys to `false`. Saving it adds the canonical ID. In the original reader, the save button still controls just that original ID. Editorial mode and position are saved under `del-reader-editorial-v7.1` by canonical ID. Original reading positions stay under `del-reader-v7` with their original IDs.

Of the 24 glossary candidates, 12 reuse existing words and 11 add a new entry with a sentence from the supplied paragraph. `comparison cost` is deferred because its assigned paragraph uses “comparison friction” and “information-processing costs”. The original word list remains intact.

To disable the pilot while preserving routes, remove only the `editorial/pilot-v7.1.js` script tag from `index.html`. All 61 original cards and original saved IDs become visible again. Leave localStorage intact. For a full code rollback, revert the pilot commit on a new branch. A full revert also returns the reader to the v7 URL behavior.

Local verification used the Node regression suite and the Edge test harness at desktop and mobile sizes. The browser suite verifies all original bodies and summaries, alias searches, consolidated favorites, edition and original anchors, and original-source links. The Node suite also verifies rollback, isolated reading positions and glossary reconciliation. The mobile run uses browser emulation.
