# Historical editorial pilot v7.1

The historical catalog still contains all 61 original numbered entries. The reader overlays the eleven editions below and presents each group once. Fifteen aliased entries bring the Read list to 46 cards (45 with bodies). The original `data/` and `imports/` files, including the missing-body notice for #1, are preserved.

| Read entry | Original sources |
| --- | --- |
| #3 The Language of Price | #3, #13, #33, #53 |
| #23 The Cost of Choice | #23, #41 |
| #47 The Productivity Paradox | #47, #54, #58 |
| #11 The Price of Convenience | #11, #25, #51 |
| #16 The Invisible Payment | #16, #28 |
| #24 The Illusion of Free | #24, #38 |
| #4 The Attention Market | #4, #27 |
| #21 Following the Crowd | #21, #44 |
| #37 The Limits of Trust | #37, #50 |
| #22 What It Means to Be Richer | #22, #39 |
| #31 The Price of Money | #31, #57 |

The supplied first draft and subsequent editorial additions are recorded in `editorial/pilot-v7.1.js`. The recorded source blob is `68c99e35825819fbe8614506b004d7dff5db0ce5`. A regression test compares it with the original LF-normalized archive prefix. `js/historical-editorial.js` validates source references, unique groups and paragraph IDs before building the overlay. If validation fails or the pilot data script is absent, the page falls back to the original catalog. This mechanism runs separately from the daily CLI, Schema and import workflow.

Search accepts an exact historical number such as `#41` and the original titles. The existing reader includes links to the complete archival versions at the end of each edited article. `#article-41` or `#41` opens the canonical #23 edition while keeping the alias in the URL. `#article-41/legacy` opens original #41. Add `/p3` or `/extension-1` to an edition URL to open a specific paragraph. `#article-41/legacy/legacy-2` and `#article-41/legacy-2` open an original paragraph. The pre-pilot site opened articles by number in the page without a URL router.

The Saved list combines favorited IDs within each group. Opening an edition leaves existing favorite keys untouched. Explicitly unsaving an edition sets the group's currently saved keys to `false`. Saving it adds the canonical ID. In the original reader, the save button still controls just that original ID. Editorial mode and position are saved under `del-reader-editorial-v7.1` by canonical ID. Original reading positions stay under `del-reader-v7` with their original IDs.

Of the 88 glossary candidates, 49 reuse existing words and 38 add a new entry with a sentence from the supplied paragraph. `comparison cost` is deferred because its assigned paragraph uses “comparison friction” and “information-processing costs”. The original word list remains intact.

To disable the pilot while preserving routes, remove only the `editorial/pilot-v7.1.js` script tag from `index.html`. All 61 original cards and original saved IDs become visible again. Leave localStorage intact. For a full code rollback, revert the pilot commit on a new branch. A full revert also returns the reader to the v7 URL behavior.

Local verification used the Node regression suite and the Edge test harness at desktop and mobile sizes. The browser suite verifies all original bodies and summaries, alias searches, consolidated favorites, edition and original anchors, and original-source links. The Node suite also verifies rollback, isolated reading positions and glossary reconciliation, including the second, third and fourth batches. The mobile run uses browser emulation.

## Second batch editorial review

The seven sources are combined into three five-paragraph Lumen/Umbra readings plus an Umbra extension each. The subscription edition preserves recurring revenue, option value, switching cost and the active repurchase test. The payment edition distinguishes execution and decision friction, the cash-flow benefit of deferred payment and affordability. The free-price edition preserves the threshold example ($32 + $6 versus $32 + $19), total cost, target substitution and counterfactual evaluation. No original content is replaced. The separate historical overlay is extended without changing its storage key or runtime implementation.

## Third batch editorial review

The six sources become three aligned five-paragraph readings plus extensions. Attention covers scarce attention, ad-supported revenue and engagement incentives; social proof covers information cascades, independence and normative versus informational influence; AI judgment covers automation bias, complementary errors, calibration, distribution shift, verification triggers and proxy/feedback risks. The first six editions are unchanged. Singular glossary forms are reused rather than adding redundant plurals (engagement metric, search cost and complementary error).

## Fourth batch editorial review

The final two overlapping financial groups become aligned readings plus extensions. Income distinguishes real purchasing power, hedonic adaptation, valuable consumption, and stock-flow accounting; the rate edition preserves four transmission channels, context and expectations checks, supply constraints and collateral feedback. The numerical examples clarify the difference between an income increase and a surplus increase, and isolate the effect of discounting under fixed assumptions. Seven glossary entries are added and nine reused. The original archives and first nine editions are unchanged. The remaining 34 standalone readings still require individual dual-mode editing.
