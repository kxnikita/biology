# IFY Biology learning sites

Interactive study sites for NCUK International Foundation Year Biology (IFYBI004). Drafted by Nikita K. These are study aids, not official NCUK resources.

Live at: https://kxnikita.github.io/biology/ (once GitHub Pages is switched on for the `main` branch).

## What is here

| Path | What it is |
|---|---|
| `index.html` | Home page. Lists every learning site. |
| `assets/css/site.css` | Shared look for every site (colours, type, layout, components). |
| `assets/js/site.js` | Shared behaviour: header, pathway menu, progress, step-through diagrams, quick checks, fill-in tables, ordering tasks, switches. |
| `assets/js/registry.js` | The list of sites shown on the home page. |
| `lo3/respiration/` | LO3: Aerobic and anaerobic respiration (AC3.8 to AC3.12). |

No build step. Plain HTML, CSS and JavaScript. Edit a file, commit, and the site updates.

## Adding a new site

1. Copy `lo3/respiration/` to a new folder, for example `lo4/gas-exchange/`.
2. Edit `module.js` in the new folder: give it a new `id`, a `title`, and the list of pages in order.
3. Write the pages. Each page is ordinary HTML inside `<main>`. The header, the menu on the left and the Back and Next buttons are added automatically.
4. Add one entry to `assets/js/registry.js` so the site appears on the home page.

## Building blocks you can reuse on any page

| Block | HTML |
|---|---|
| Quick check | `<div class="check">` with a `<p class="check-q">` and one `<button>` per option. Put `data-ok` on the right one and the feedback in `data-why`. |
| Step-through | `<div class="stepper">` holding a diagram and an `<ol class="stepper-text">`. Use `data-from="3"` on anything that should appear from step 3. |
| Predict, then reveal | `<div class="think">` with a `<details>` inside. |
| Fill-in table | `<table class="fill">` with `<input data-a="2">`. |
| Put in order | `<div class="order">` with `<ol class="order-src" hidden>` listing the steps in the correct order. |
| Switch | `<div class="switch" data-target="#id">` with `<button data-mode="x">`. Elements inside the target with `data-show="x"` appear only in that mode. |
| Carbon dots | `<span class="c" data-c="6" data-p="2"></span>` |
| Four-question colours | Add `l-carbon`, `l-energy`, `l-hydrogen` or `l-location` to any element. Add `data-lenses` to `<body>` to show the tracer bar. |

## Before publishing a page

- Content matches the current NCUK Module Specification for that Learning Outcome.
- No NCUK past-paper questions, mark schemes or teacher-only material. Practice questions are written for the site.
- No images taken from other websites or textbooks. Diagrams are drawn in the page.
- No student names or results.
