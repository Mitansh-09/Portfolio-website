# Mitansh Dev · Portfolio

A React and Vite portfolio covering my software work at Madras High Court, project case studies, and hackathon achievements.

[Visit the live portfolio](https://mitansh-09.github.io/Portfolio-website/)

## Local development

Requires Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Use the URL printed by Vite. Run `npm run build` to build into `dist/`, or `npm run preview` to preview that build.

## Publishing

The site uses the existing GitHub Pages branch publishing configuration on `main`. After editing the source in `src/` or `public/`, run `npm run build:pages` and commit the updated generated files at the repository root. When Vite changes an asset filename, remove the previous hashed file if the generated HTML or CSS no longer uses it. GitHub Actions checks that the committed publication matches the build.
