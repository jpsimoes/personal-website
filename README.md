# Jorge Piano Simões · Academic website

[Visit the website](https://jorgepianosimoes.com/) · [Selected research](https://jorgepianosimoes.com/#work) · [Talks and speaker materials](https://jorgepianosimoes.com/speaking/) · [Writing](https://jorgepianosimoes.com/#writing)

I study digital health, chronic pain and tinnitus at the University of Twente. This repository contains the Astro source for my personal website, including research highlights, opportunities for collaboration, conference materials and essays.

For the analysis behind *Can grant scores tell us when to use a lottery?*, see the [study repository](https://github.com/jpsimoes/grant-review-precision).

## Run locally

Use Node.js 22 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in `dist/`, then `npm run preview` to inspect it. Netlify builds the production site from this repository using [netlify.toml](netlify.toml).

## Update the site

| Content | Source |
| --- | --- |
| Research, collaborations and supervision | [Home page](src/pages/index.astro) |
| Talks, short CV and speaker materials | [Speaking page](src/pages/speaking.astro), [bios](src/data/bios.json) and [downloads](public/files/) |
| Contact and researcher profiles | [Shared profile data](src/data/profile.ts) |
| Essays | [Writing collection](src/content/writing/) |

Each essay is a Markdown file with `title`, `date` and `description` in its front matter. Astro adds it to the home page, [RSS feed](https://jorgepianosimoes.com/rss.xml) and [sitemap](https://jorgepianosimoes.com/sitemap.xml). The [collection schema](src/content.config.ts) also supports author, PDF and licence details.

## Visitor statistics

The [shared layout](src/layouts/Base.astro) loads [GoatCounter](https://jorgepianosimoes.goatcounter.com/) only on the production HTTPS domain and its www alias. Local builds and Netlify previews do not send pageviews. Counts cover HTML pages and exclude direct PDF and RSS requests.

## Licence

The site content is available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) unless a page specifies another licence.
