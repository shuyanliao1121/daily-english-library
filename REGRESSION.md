# v7 verification results

Base: main c713dba. Existing tests were executed before edits: 5 pass / 5 fail (obsolete 36-issue/hash assumptions; see docs/V7-AUDIT.md).

## Automated script tests

`node --test tests/regression.test.mjs tests/import.test.mjs`: **17 passed, 0 failed**.

The updated regression preserves relevant original checks: external classic scripts, archive opening, text/summary retention, search, favorites across reload, word categories, Speaking reveal/categories, theme persistence, Reading Lamp B, and data-only incremental rendering. The retired Review/mastery assertions were replaced by checks that those actions are absent and their stored data is untouched. The historical LF-normalized byte-prefix hashes are from the fresh 61-issue clone; later append-only imports can still pass.

New checks cover Lumen/Umbra/comparison, extension IDs, mode persistence, source-prioritized lookup, safe rendering, new/old import preview and write, numbering, duplicate prevention, source mismatches, missing content, invalid alignment, concurrent lock rejection and simulated mid-write failure restoring all four original data files. All import writes occur in temporary copies. The DOM model cannot establish layout, scroll behavior or browser storage behavior.

## Real browser engine

`node tests/browser.mjs`: **42 checks passed**, no browser runtime exceptions. Microsoft Edge 158.0.4370.45, headless Chromium engine, Windows. Desktop 1280×900 uses mouse input; mobile 390×844 uses device/touch emulation and CDP touch events. This is actual browser execution, not the Node DOM harness, and is not a physical phone test.

Each size checks all 61 historical readers, exact textContent equality for 60 bodies, all 60 Chinese summaries and no invalid legacy mode controls. It also checks article search, existing article favorites, default Lumen, click lookup, word favorite persistence, Umbra extensions, paragraph anchors on switching, extension-to-core fallback, comparison rows, close/reopen/reload position and mode, Library searches, Speaking reveal, old storage keys and horizontal overflow. A test revealed the need for a sticky Close/Save bar; the corrected implementation passed the rerun.

Screenshots in tests/artifacts were visually inspected: mobile/desktop Read screens and dark reader comparison. These show synthetic TEST ONLY #62 served only by the browser test route. Production data still contains 61 indexes. Test artifacts contain no real user browser storage; the browser uses a fresh temporary profile.

## Not verified

Physical iOS Safari / Android Chrome, OS-level Auto theme changes, screen readers, browser private-mode quota failures, file:// browser-specific persistence, production hosting and the live GitHub main-branch import Action have not been exercised. No deployment, scheduled publication or real import was performed. v1/v2 import CLI behavior and workflow configuration were checked locally; do not infer a live Actions pass.

Text meaning/difficulty and whether editorial paragraphs correspond semantically require human content review. The current historical archive has no real dual-version article; dual rendering is tested with clearly marked synthetic fixtures only.
