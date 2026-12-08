// Case study content. Every "[CONFIRM: ...]" marker is a fact that could not be
// verified from sources and must be answered or removed before this ships.
// Run `npm run check:case-study` to list the markers that are still open.

export const caseStudies = {
  kaifinn: {
    id: "kaifinn",
    title: "Kaifinn",
    oneLiner:
      "A social web app for users in Cambodia: feed, stories, posts, video, chat and calls.",
    role: "Led the Nuxt frontend",
    company: "OTRES",
    dates: "[CONFIRM: start and end dates, e.g. 'Aug 2026 – Present']",
    hero: {
      // Put a screenshot at public/assets/kaifinn/web-feed.webp and set image to
      // "/assets/kaifinn/web-feed.webp". Desktop capture of the public feed; other users' photos and names blurred.
      image: "/assets/kaifinn/web-feed.webp",
      alt: "The public Kaifinn web feed on desktop, with other users' photos and names blurred",
    },
    liveUrl: "https://kaifinn.com",
    problem:
      "Kaifinn is a social web app for users in Cambodia, with a feed, stories, posts and video, plus chat and calls. The web client had to feel like a fast single-page app for signed-in users, while keeping public posts and profiles server-rendered so they can be shared and found. [CONFIRM: one sentence on the goal or audience, in your own words]",
    roleBullets: [
      "Built features in the Nuxt 4 client: sign-in (email, Google, Apple) and sessions, the feed, the post composer, stories with archive and highlights, notifications, chat and 1:1 voice and video calls.",
      "Set up the hybrid rendering, error monitoring and CI described below.",
      "Worked from the Go API's Swagger specs, generating TypeScript types for each service so the client and API stay in step.",
      "[CONFIRM: which of these were mainly yours, and which were shared with teammates]",
    ],
    stack: [
      "Nuxt 4",
      "Vue 3",
      "TypeScript",
      "Pinia",
      "TanStack Query",
      "Tailwind CSS 4",
      "Ark UI",
      "i18n (English / Khmer / Chinese)",
      "Playwright",
      "Sentry",
      "LiveKit",
      "Go REST API (consumed)",
      "Cloudflare",
    ],
    architecture: {
      caption:
        "Simplified. The browser reaches the Nuxt server and the Go API through Cloudflare; the Nuxt server also calls the Go API when it renders on the server; browser errors go to Sentry through a same-origin tunnel on the Nuxt server. [CONFIRM: that this matches the production routing]",
    },
    challenges: [
      {
        title: "Server rendering without breaking the single-page app",
        decision:
          "I turned Nuxt SSR on, kept every route client-rendered with a catch-all route rule, then opted public pages in one at a time: the guest feed, explore, public posts and profiles.",
        tradeoff:
          "Server rendering needs code that is safe on the server. API clients are created per request and forward the visitor's cookie and IP headers, the auth store avoids shared state, and browser-only code is guarded. Closed menus and dialogs are kept out of the server HTML, which fixed a hydration crash.",
        result:
          "Public pages render on the server. A Playwright test checks that API data appears in the server HTML and that cookies don't leak between requests.",
      },
      {
        title: "Seeing production errors without leaking user data",
        decision:
          "Browser events go through a same-origin tunnel route that checks the Sentry project before forwarding. Failed API calls (5xx and network errors) are reported with the endpoint, status and user id only, with IDs in paths stripped. Source maps are uploaded at build time and then removed from the deployed output.",
        tradeoff:
          "The security policy (CSP) ships in report-only mode and reports to Sentry first, so a missed domain shows up as a report instead of a broken page. The cost is that it doesn't block anything yet.",
        result:
          "Errors are tied to a release (the git commit) with readable stack traces, and each environment is labelled separately.",
      },
      {
        title: "Real-time stories without hammering the API",
        decision:
          "Cut the number of API calls: no list reload if the tab returns within 30 seconds, live events batched into one fetch per story, no instant retry after a 429, highlight covers loaded only when on screen, and one live stream for suggestions that runs only while they are visible.",
        tradeoff:
          "The story list can be a few minutes old, in exchange for far fewer requests.",
        result:
          "[CONFIRM: measured drop in API calls. The change notes say the saving was not measured against the real API.]",
      },
    ],
    results: [
      "Every pull request runs type checks, lint, unit tests, a production build and browser tests (Playwright, split into 4 parallel shards).",
      "264 pull requests merged between Aug 21 and Nov 19, 2026 from my branch workflow, many of them batch merges. [CONFIRM: show this number or drop it]",
      "Production Largest Contentful Paint p75 about 1.36 s, p95 about 3.9 s (Sentry, 30 days to Dec 8, 2026, 8,450 samples). [CONFIRM: publish this figure, or re-measure first. An earlier Nov 3 reading was p75 0.42 s from a different query.]",
      "[CONFIRM: user count or launch date, if you want to show one and are allowed to]",
    ],
    links: {
      live: "https://kaifinn.com",
      repoNote: "Company code is private; details available on request.",
      video: {
        src: "/assets/kaifinn/demo.mp4",
        poster: "/assets/kaifinn/demo-poster.jpg",
        caption:
          "25-second screen recording of the web app on desktop: scrolling the public feed, then opening a public post. Other users' photos and names are blurred.",
      },
    },
  },
};

export const CONFIRM_PATTERN = /\[CONFIRM:[^\]]*\]/g;

export default caseStudies;
