# Sagitware LLC website

Source for [sagitware.com](https://sagitware.com), built with [Astro](https://astro.build) and React and hosted on GitHub Pages.

## Editing content

Page copy lives in JSON files under `src/content/`:

- `IntroContent.json`: the hero section at the top of the home page
- `ProductContent.json`: the Products section

Page title and meta description are set in `src/pages/index.astro` (passed to `src/layouts/Layout.astro`).

Header navigation links are listed in `NAV_ITEMS` in `src/components/Header/index.tsx`. Only add a link once the matching section exists on the page.

## Commands

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Start a local dev server at `localhost:4321`  |
| `npm run build`   | Build the site into `dist/`                   |
| `npm run preview` | Serve the built site locally                  |
| `npm run deploy`  | Build and publish `dist/` to the `gh-pages` branch |

The custom domain is set by `public/CNAME`, which is copied into every build.
