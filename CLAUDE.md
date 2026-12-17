# Working on Watcher

Before any change, read:

- `PROJECT_STANDARDS.md`: content, sourcing, data rules, code, testing and the issue process.
- `design/DESIGN.md`: the look (themes, color tokens, type, components, map, motion) and the decision log.

Then:

- Match the existing code and design. Use the design tokens; don't add shadows, glows, rounded corners or decorative motion.
- After data changes, run `node tools/check.mjs`, then `node tools/connections-layout.mjs` if people or links changed, then `node tools/build-pages.mjs`.
- Check the change in a browser at desktop and 390px wide, in both themes.
- Work in small pull requests with a preview link. Don't merge without the owner's approval.
- When a change adds or alters a visual pattern, update `design/DESIGN.md` in the same pull request.
