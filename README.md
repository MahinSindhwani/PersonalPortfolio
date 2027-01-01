# msindhwani.dev

My corner of the internet: a one-page portfolio with a working terminal in the middle of it.

**[Visit the site](https://msindhwani.dev)** · **[Preview the new version](https://msindhwani.dev/?preview)**

I build apps people actually want to use, even if sometimes that's just me. This one covers my work, my projects and how to reach me. It also answers a few questions nobody asked.

## Worth trying

These are in the new version, so use the preview link until it launches.

- **The terminal.** It opens on `msfetch`, a neofetch-style summary of me, and the rest of the site is its file system. Start with `ls`, `cat` a project or ask it `whoami`. Tab completes, the up arrow recalls and Ctrl+L clears.
- **The background.** An ASCII field that brightens around your cursor. It holds still on touch screens and for anyone who has motion turned off.
- **The shortcuts.** `g` goes back to the top and `r` opens my resume.
- **The rest.** There is a command that `help` won't mention. The browser console might.

The terminal and shortcuts need a keyboard, so they only show up on a laptop or desktop.

## Built with

React 19, TypeScript and Vite, with plain CSS modules and IBM Plex Mono. The terminal and the background are written from scratch. GitHub Actions deploys it to GitHub Pages.

It started out as vanilla JavaScript.

## Run it locally

You need Node 22.

```bash
npm install
npm run dev      # start the dev server, then open /?preview for the new version
npm run build    # type-check and build to dist/
npm run preview  # serve the build
```

## Find your way around

```
src/
  analytics/    PostHog setup and the list of events
  components/   one component and its CSS module each
  data/         everything the site says, one file per section
  hooks/        React hooks
  legacy/       the previous version, until the new one launches
  lib/          logic with no rendering, like the terminal commands
  styles/       design tokens and shared styles
```

To change what the site says, edit `src/data/`. The page and the terminal read the same files, and a missing field fails the build instead of breaking the page. The resume is `public/resume.pdf`.

## Privacy

PostHog counts visits, clicks, terminal commands and resume downloads on the live site. If you tell the terminal your name, I see that too. There are no cookies or recordings, and nothing else you type is sent. Every custom event is listed in [`src/analytics/events.ts`](src/analytics/events.ts).

## Working on it

The [roadmap](https://github.com/MahinSindhwani/PersonalPortfolio/issues/34) has what's done and what's next. Changes are small branches from `main`, and merging one deploys it.

## Say hi

[mahinsindhwani@gmail.com](mailto:mahinsindhwani@gmail.com) · [LinkedIn](https://linkedin.com/in/mahinsindhwani)
