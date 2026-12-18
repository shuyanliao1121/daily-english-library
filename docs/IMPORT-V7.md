# Importing v7 content

Keep the existing `imports/daily-NNN.json` workflow. A v1 pack remains valid without any dual text. v2 requires `article.reading`; `body` and `summaryZh` remain required in both versions. `body` stores the supplied original/fallback text verbatim. The importer never generates either reading version or historical text.

Use the completed [JSON Schema](../schema/daily-import-v1.schema.json) for structural validation (the original filename is retained; it now describes v1 and v2). The CLI uses that same Schema with Ajv 2020 in strict mode for structural checks, without coercion/defaults/property removal. Install the pinned tooling first with `npm ci --ignore-scripts`. Numbering, source relationships, duplicates, existing-data integrity and cross-version paragraph alignment remain semantic CLI checks. It runs these semantic checks in preview mode too.

The following is a structural example, **TEST ONLY**, not a real article or an import-ready lesson. Replace all example content with reviewed source material; retain the existing article metadata, words, Speaking and Expressions fields illustrated by real v1 packs.

```json
{
  "version": 2,
  "articleNumber": 62,
  "article": {
    "n": 62,
    "title": "TEST ONLY — shared topic",
    "category": "Test",
    "themes": ["Test"],
    "framework": "TEST ONLY",
    "coreIdea": "TEST ONLY",
    "body": "TEST ONLY original supplied text.",
    "summaryZh": "测试专用概要。",
    "reading": {
      "lumen": [
        {"id": "p1", "text": "TEST ONLY simpler explanation."},
        {"id": "p2", "text": "TEST ONLY second point."}
      ],
      "umbra": [
        {"id": "p1", "text": "TEST ONLY deeper explanation of the same point."},
        {"id": "analysis-1", "text": "TEST ONLY extra analysis.", "extension": true},
        {"id": "p2", "text": "TEST ONLY deeper second point."}
      ]
    }
  },
  "words": [{"word": "explanation", "type": "vocab", "meaningZh": "解释", "example": "TEST ONLY explanation.", "source": 62, "paragraphIds": ["p1"]}],
  "speaking": [{"question": "TEST ONLY question?", "category": "Test", "framework": "TEST ONLY", "response": "TEST ONLY response.", "source": 62, "expressions": []}],
  "expressions": []
}
```

Both versions share article metadata and topic. Human editorial review must confirm that the texts actually discuss corresponding points: a validator can check IDs and order, not meaning or difficulty.

The `extension` property is allowed only on Umbra paragraphs (a Lumen `extension` property is rejected even when false). `reading: null` is invalid in both versions; omit the property for a legacy v1 pack.

Lumen IDs must be unique and use letters, digits, `_` or `-`. Umbra core IDs must exactly match Lumen in the same order. Additional Umbra paragraphs require `extension: true` and distinct IDs. Extensions can appear before, between or after core paragraphs. Word `paragraphIds` are optional, unique, and must reference existing paragraphs. Text inside new paragraphs is plain text; it is escaped by the reader.

Preview and write:

```sh
npm ci --ignore-scripts
node scripts/import-daily.mjs imports/daily-062.json
node scripts/import-daily.mjs imports/daily-062.json --write
```

The next number must be current maximum + 1. Re-importing an issue fails. Repeated vocabulary is permitted (existing behavior); repeated Speaking questions fail. Keep filenames zero padded so repository browsing remains clear; Actions uses numeric sorting and examines the full push range.

Before writing, the importer parses all candidate scripts and verifies their combined data in memory. A write lock rejects concurrent writes. Caught write errors restore the original four files. In Actions, no updated data commit is pushed unless every selected pack succeeds. No schedule is enabled.

An abrupt process termination or power loss is outside the caught-error rollback guarantee. If `data/.import.lock` remains, first confirm no import process is running, inspect `git diff -- data`, recover the four files from the prior commit if needed, then remove only that stale lock. Do not bypass a live lock. Git is the recovery source; do not rebuild missing historical content.
