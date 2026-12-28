# Mitansh Dev · Portfolio

A React and Vite portfolio covering my software work at Madras High Court, project case studies, and hackathon achievements.

[Visit the live portfolio](https://mitansh-dev.vercel.app/)

## Local development

Requires Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Use the URL printed by Vite. Run `npm run build` to build into `dist/`, or `npm run preview` to preview that build.

## Publishing

Vercel builds the production site from `main` using `npm run build -- --base=/` and publishes `dist/`.

The repository also publishes to [GitHub Pages](https://mitansh-09.github.io/Portfolio-website/) from `main`. After editing the source in `src/` or `public/`, run `npm run build:pages` and commit the updated generated files at the repository root. When Vite changes an asset filename, remove the previous hashed file if the generated HTML or CSS no longer uses it. GitHub Actions checks that the committed publication matches the build.
