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
      // "/assets/kaifinn/web-feed.webp". Desktop capture of the public feed (1440x900).
      image: "/assets/kaifinn/web-feed.webp",
      alt: "The public Kaifinn web feed on desktop: a vertical post viewer with trending templates and articles in the right rail",
    },
    // Screenshots of every page that works without logging in (1440x900, taken
    // from the live site as a guest). Captions describe what is visible. "built"
    // only repeats what the role notes above already say.
    features: [
      {
        id: "feed-for-you",
        title: "Home feed",
        image: "/assets/kaifinn/pages/feed-for-you.webp",
        caption:
          'The guest "For you" feed: a full-height post viewer with like, comment, repost, save and share buttons, plus a search box, Trending templates and Trending articles in the right rail.',
        built: "The feed, and server rendering for public pages.",
      },
      {
        id: "feed-next-post",
        title: "Scrolling the feed",
        image: "/assets/kaifinn/pages/feed-next-post.webp",
        caption:
          "The next post in the feed, showing the author, how long ago it was posted, the reaction count and the action buttons.",
      },
      {
        id: "post-detail-video",
        title: "Post page: collage",
        image: "/assets/kaifinn/pages/post-detail-video.webp",
        caption:
          "A single public post at its own address, with a collage, author, age and the same actions as the feed.",
        built: "Server rendering for public posts.",
      },
      {
        id: "post-detail-photo",
        title: "Post page: photo",
        image: "/assets/kaifinn/pages/post-detail-photo.webp",
        caption:
          "A photo post with a text overlay, and the author's avatar, name and age at the bottom.",
      },
      {
        id: "post-comments",
        title: "Comments",
        image: "/assets/kaifinn/pages/post-comments.webp",
        caption:
          'The comments panel opens beside the post. This post has 0 comments, so it shows "No comments yet" and a comment box.',
      },
      {
        id: "post-more-menu",
        title: "Post menu",
        image: "/assets/kaifinn/pages/post-more-menu.webp",
        caption:
          'The post\'s "..." menu offers "Use this template" and "Download".',
      },
      {
        id: "nav-more-menu",
        title: "Navigation",
        image: "/assets/kaifinn/pages/nav-more-menu.webp",
        caption:
          'The left rail lists Home, Following, Courses, Articles and Friends. "More" opens Groups, Channel, Video, Music and Saved.',
      },
      {
        id: "login-prompt",
        title: "Log-in prompt",
        image: "/assets/kaifinn/pages/login-prompt.webp",
        caption:
          'Trying to use a template as a guest opens a "Log in to Kaifinn" dialog with email or username, password, and Apple and Google buttons.',
        built: "Sign-in with email, Google and Apple.",
      },
      {
        id: "profile",
        title: "Public profile",
        image: "/assets/kaifinn/pages/profile.webp",
        caption:
          "A public profile with a cover photo, avatar, name, handle, following and follower counts, and a grid of posts showing views, likes and age.",
        built: "Server rendering for public profiles.",
      },
      {
        id: "articles-list",
        title: "Articles",
        image: "/assets/kaifinn/pages/articles-list.webp",
        caption:
          "The Articles page lists articles by people on Kaifinn, each with the author, a Follow button, a thumbnail, and like, comment and share counts.",
      },
      {
        id: "article-detail",
        title: "Article page",
        image: "/assets/kaifinn/pages/article-detail.webp",
        caption:
          "An article with its cover image and text, and the author's card with Follow and View profile buttons in the right rail.",
      },
      {
        id: "article-share",
        title: "Share an article",
        image: "/assets/kaifinn/pages/article-share.webp",
        caption:
          "The share sheet at the end of an article: Telegram, Facebook, Instagram, WhatsApp, X and Copy link.",
      },
      {
        id: "login",
        title: "Log in",
        image: "/assets/kaifinn/pages/login.webp",
        caption:
          'The log-in page, with Email and Phone tabs, password, Forgot password, and Apple and Google buttons, beside a "Make it yours" panel with template previews.',
        built: "Sign-in and sessions.",
      },
      {
        id: "signup",
        title: "Sign up",
        image: "/assets/kaifinn/pages/signup.webp",
        caption:
          '"Create your Kaifinn account", with a Continue button and the same template panel.',
        built: "Sign-in and sessions.",
      },
      {
        id: "forgot-password",
        title: "Reset password",
        image: "/assets/kaifinn/pages/forgot-password.webp",
        caption:
          '"Reset your password": an email or username field and a button to send the reset.',
      },
      {
        id: "feed-khmer",
        title: "Khmer interface",
        image: "/assets/kaifinn/pages/feed-khmer.webp",
        caption:
          "The feed with the interface in Khmer. No language switch is visible to guests, so this was captured by setting the site's language cookie.",
        built: "The English, Khmer and Chinese interface (i18n).",
      },
      {
        id: "feed-chinese",
        title: "Chinese interface",
        image: "/assets/kaifinn/pages/feed-chinese.webp",
        caption: "The same feed with the interface in Simplified Chinese.",
      },
      {
        id: "courses",
        title: "Coming-soon pages",
        image: "/assets/kaifinn/pages/courses.webp",
        caption:
          'Courses, Groups, Channel, Video and Music open placeholder pages that say "Coming soon".',
      },
    ],
    featuresNote:
      "[CONFIRM: which of these screens you built yourself and which were shared with teammates]",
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
          "20-second screen recording of the web app on desktop: scrolling the public feed, then opening a public post.",
      },
    },
  },
};

export const CONFIRM_PATTERN = /\[CONFIRM:[^\]]*\]/g;

export default caseStudies;
