# My web guide, tools, and library

Prompts, checklists and notes to copy into any project. Built with React and [Astryx](https://astryx.atmeta.com).

## Use it

Open `dist/index.html` with a double-click. It works offline.

## Add or change something

Everything is a Markdown file in `library/<shelf>/`. To add an entry, make a file such as `library/react/my-note.md`:

```markdown
---
title: My note
summary: One line that says what it is for.
order: 3
---

The text to copy goes here.
```

A new folder becomes a new shelf. To choose its name, description and place, add it to `SHELVES` in `src/content.ts`. Its icon goes in `src/Shelf.tsx` and its color in `src/themes/library/libraryTheme.ts`.

Then run `npm run build` and refresh `dist/index.html`.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install once, before the other commands |
| `npm run dev` | Open a live version while you edit |
| `npm run build` | Check the code and update `dist/index.html` |
| `npm test` | Check the library files and the copy and search logic |

After changing colors or fonts in `src/themes/library/libraryTheme.ts`, run `npx astryx theme build src/themes/library/libraryTheme.ts`.

`archive/checklists-v1.html` is the first version of this app.
