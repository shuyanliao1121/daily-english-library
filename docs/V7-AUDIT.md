# v7 pre-change audit

Base: main c713dba (fresh HTTPS clone, clean worktree). Development branch: feat/v7-dual-reading-library.

Actual counts: 61 indexes, 60 English bodies, 60 Chinese summaries, 557 words, 86 Speaking Cards, 86 Expressions. #1 has never had a body or summary; retain its missing-content notice. No history will be synthesized.

Original regression command: `node --test tests/regression.test.mjs`: 5 passed, 5 failed before edits. Tests still assert the 36-issue baseline, frozen UI hashes and synthetic #37; these conflict with the current 61-issue data and v7 requirements. Preserve applicable checks and update obsolete assertions.

`schema/daily-import-v1.schema.json` was an empty 2-byte file. Importer manually validates v1, checks sequential numbering, appends data and restores files on caught errors. Existing Actions triggers on main pushes changing import packs, then commits data as the bot. No schedule exists or will be added.

Storage: `del-saved` (word favorites), `del-saved-articles` (article favorites), `del-word-states` (retired mastery), `readingTheme`. Preserve all keys and unrelated entries; use a separate v7 key for reader positions/modes. Storage remains browser/origin specific.
