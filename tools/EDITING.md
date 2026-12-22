# Editing the site's text in a spreadsheet

Every title, subtitle and paragraph on the site can be edited in one spreadsheet, without touching `index.html`. That covers people, claims, map places, the org chart, timeline entries, books and films, key facts and photo captions. Each piece of text is one row.

## For the owner

1. Ask Claude for a fresh copy of the text spreadsheet (`Watcher-site-text.xlsx`). Each copy is made from the live site, so ask again if yours is old.
2. Open it in Excel, Numbers or Google Sheets, and edit only the yellow column, **Text (edit this)**.
   - Use the filter arrows to narrow it down, for example **Where** = Claim. Or search with Ctrl+F (Cmd+F on a Mac).
   - Keep the words listed under **Cited phrases** in your new text, exactly as written. Each one is tied to a source footnote.
   - Use plain text only: no HTML, and don't empty a cell to delete text.
   - A claim's status (shown false, unverified and so on) isn't in the sheet. Ask Claude to change a status.
3. Send the file back. Either upload it to GitHub (repository, **Add file**, **Upload files**, into an `edits` folder, choosing **Create a new branch**), or tell Claude where it is.
4. Claude applies only the rows you changed, runs the checks, fixes any citation your wording moved, and opens a pull request with a preview. It goes live when you say "merge".

## For Claude

```
node tools/text-sheet.mjs export site-text.csv                        # every text row, as CSV
python3 tools/text-sheet-xlsx.py to-xlsx site-text.csv Watcher-site-text.xlsx   # needs: pip install openpyxl
python3 tools/text-sheet-xlsx.py to-csv edited.xlsx edited.csv       # the owner's file back to CSV
node tools/text-sheet.mjs import edited.csv                           # apply the changed rows
node tools/check.mjs && node tools/build-pages.mjs
```

- Import changes a row only where **Text** differs from the hidden **Original** column. It writes nothing for a row if the site no longer holds that Original text, if the text appears twice in the entry, or if the new text is empty or contains HTML. It lists each skipped row instead. A newer change on the site is never overwritten.
- If check.mjs reports `cited phrase ... is no longer in paragraph N`, move that citation's phrase in `CITE` to the owner's new wording. Don't revert their edit.
- If an edit changes what a claim says, treat it like any content change: it still has to be neutral and sourced (PROJECT_STANDARDS.md). Raise anything doubtful in the PR instead of silently changing it.
- Don't commit the spreadsheet or CSV files. They're copies and go stale. Delete the owner's uploaded file in the same PR that applies it.
