# mahinsindhwani

My personal site, live at **[msindhwani.dev](https://msindhwani.dev)**.

A single-page portfolio with a terminal look, inspired by [opencode.ai](https://opencode.ai).

## Stack

- React 19 + TypeScript
- Vite
- IBM Plex Mono (self-hosted via Fontsource) and Tabler Icons
- Deployed on GitHub Pages via GitHub Actions

## Running it locally

Requires Node 22.

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

## Updating content

All text on the site lives in [`src/data/`](src/data), one file per section: `profile.ts`, `experience.ts`, `projects.ts`, `stack.ts`, `recognition.ts` and so on. Each file types its own shape, so a missing field fails the build instead of breaking the page.

The resume download is `public/resume.pdf`.

## Project layout

```
src/
  components/   one component + CSS module each
  data/         everything the site says, one file per section
  hooks/        React hooks
  lib/          logic with no rendering (terminal commands, ASCII background, scrolling, clipboard)
  styles/       design tokens, base styles and shared CSS modules
```

## Little extras

- A small terminal in the hero, on a laptop or desktop. It opens on `msfetch`, a neofetch-style summary, and its files come from `src/data/`: try `ls`, `cd work` or `cat`. `help` lists the commands, Tab completes, the up arrow recalls and Ctrl+L clears.
- An ASCII background that brightens near the cursor. It stays still on touch screens and for people who turn off motion.
- On a laptop or desktop: `g` back to top, `r` open resume.

## Analytics

PostHog counts visits, clicks on buttons and links, terminal commands, resume downloads and the name someone gives `whoami`, on the live site only. It loads after the page, uses no cookies and never sends anything else people type. The events are listed in `src/analytics/events.ts`.

## Working on it

The [Roadmap issue](https://github.com/MahinSindhwani/PersonalPortfolio/issues/34) lists what is done, what is next and what is waiting. Each change is a small branch cut from `main`, with its pull request targeting `main`.

Merging to `main` deploys, but visitors still see the old site in `src/legacy/`. The new one opens at [msindhwani.dev/?preview](https://msindhwani.dev/?preview), or `/?preview` locally. To launch it, set `NEW_SITE_IS_LIVE` to `true` in `src/lib/preview.ts`, then delete `src/legacy/`.

## Deploying

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes `dist/` to GitHub Pages. `public/CNAME` points it at `msindhwani.dev`.
