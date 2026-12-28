---
title: Contributing
description: How to contribute to the MemoryLab documentation.
---

The application's source code is not yet publicly available, so code
contributions are not currently open. You can contribute to this documentation
at [JamesShayler/MemoryLab-Docs](https://github.com/JamesShayler/MemoryLab-Docs).
Follow that repository's contributing and security guidance.

## Working on the documentation

```powershell
npm ci
npm run dev      # local preview while editing
npm run build    # fails on broken internal links
npm run preview  # serve the built site
```

Pages are in `src/content/docs`. When adding a page, add it to the sidebar in
`astro.config.mjs`. Search works in the built site, not in `npm run dev`.

## Writing rules

- Document only behaviour that exists.
- Mark anything unbuilt as **Planned**, in the title, the sidebar badge and a
  notice at the top of the page.
- Keep tutorials (Getting started) separate from reference material.
- Do not add performance figures or screenshots that were not produced from a
  real build.
- Keep the project's purpose in view: development, debugging, research and
  authorised testing. Anti-cheat bypass and stealth are out of scope.
