# Bible Study — multi-book archive

The reader uses a canonical 66-book catalog (`dist/catalog.js`) and a content registry (`studyBooks`). Existing Galatians Markdown, rendered data, and SVG diagrams remain byte-for-byte unchanged.

## Adding a book

1. Capture each original response verbatim as UTF-8 Markdown, keeping all source assets and citations. Follow the Verbatim Chat-to-Site Workflow.
2. Put the chapter Markdown, rendered content and assets in a book-specific directory under `dist/full/<book-id>/`. Use the book ID in the catalog.
3. Build an array of chapter records with the same shape as Galatians: `n` (chapter number), `html` (full HTML), `headings` (objects with id, text, level; verse anchors v1, v2, etc.), `markdown` (relative download URL), and optional `summary`. Keep image and diagram URLs relative to the site root.
4. Load the generated chapter data before the catalog script, then add a registry entry in `studyBooks`. The catalog, book selector, available-chapter count, search index, chapter route and navigation will automatically reflect it. Partially completed books show only published chapters in the sidebar and show placeholder screens for missing chapters.
5. Validate source/HTML/visual counts and publish the existing project.

Canonical routes: `#/library`, `#/read/<book-id>/<chapter-number>`, and `#/read/<book-id>/<chapter-number>/<anchor>`. Chapter zero is the overview. Older `#chapter-N` and `#chapter-N-vV` links remain supported for Galatians.
