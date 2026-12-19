# Retrieve screenshots by task

Run from the project root. Set SKILL to the installed portfolio-journal folder. The agent does this work. The designer need not enter metadata. First inspect and confirm the permitted image and its role. Index existing approved files and all meaningful new captures, including discarded options, using the same command.

```sh
node "$SKILL/scripts/assets.cjs" add "docs/old-cart.png" '{"id":"B001","stage":"baseline","flow":"checkout","state":"filled-cart","platform":"web","setup":"phone-390-light-demo1","origin":"supplied","version":"release 1.2","caption":"Remove sits beside the close action.","source":"Release archive"}'
node "$SKILL/scripts/assets.cjs" add ".portfolio-journal/images/D003-after.png" '{"id":"A003","stage":"selected","flow":"checkout","state":"filled-cart","platform":"web","setup":"phone-390-light-demo1","origin":"capture","version":"prototype 3","caption":"The close action moves to the header.","decision":"D003"}'
node "$SKILL/scripts/assets.cjs" gallery
```

Use a JSON file instead of inline text for complex metadata by passing its private path as the last argument. Never insert untrusted source text into a shell command. Only PNG, JPEG and WebP files up to 40 MiB each are supported. Copying preserves embedded metadata. Inspect it before any sharing. The helper does not redact data or check consent.

- Use unique IDs. Required fields appear in both examples except source and decision. Optional fields are source, date (original date, if known) and decision. The helper records indexing time separately. Version may be unknown. Record dates, release order and confidence in baseline.md.
- Stages are baseline (verified starting UI), first (first prototype), before (interim version), option (alternative), proposal (unimplemented), selected (chosen design), shipped (verified release). Origins are supplied, capture, rerender, reconstruction and figma. Mark any reconstruction as an illustration. Platforms are web, ios, android, desktop and other. A mobile browser is web.
- Each add creates a preserved image and metadata file under .portfolio-journal/assets and rebuilds .portfolio-journal/gallery.html. Never reuse an ID or replace an original. For corrections, document the change in log.md, correct only descriptive metadata in the JSON and rebuild. Never edit a checksum to hide a changed file.
- Rebuild at milestones and before drafting. Resolve warnings about missing, changed or unindexed files. Review older captures only if safe. The gallery is generated, so keep notes elsewhere. Find a flow, state or decision in the gallery or search the JSON records. Grouping uses exact flow, state, platform, setup and pixel dimensions. Verify meaning, chronology and actual visual differences manually. No automatic group proves comparability.
- Choose the original and the relevant selected or shipped version for a redesign. Choose an interim version and next iteration for an individual decision. Use first and selected for a new product. Label both. If dimensions or data differ, describe the mismatch and show individually or recapture if safe. Include only relevant options. Link the actual assets/ files and captions from the private draft. Never share the private gallery.
- Without Node, keep the same metadata in baseline.md with stable links to permitted private files. Follow this path for unsupported formats, restricted storage or unavailable tools.
