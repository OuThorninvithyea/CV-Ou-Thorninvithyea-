import { Code, Zap, Database, Layers } from "lucide-react";

export const projects = [
  {
    title: "Kaifinn",
    description:
      "Mobile-first social app for users in Cambodia: feed, stories, posts, video, chat and calls. I worked on the Nuxt 4 web client at OTRES, including server rendering, Sentry monitoring and CI. Codebase is private; case study below.",
    technologies: [
      "Nuxt 4",
      "Vue 3",
      "TypeScript",
      "Sentry",
      "Cloudflare",
      "Playwright",
    ],
    features: [
      "Hybrid SSR: public pages server-rendered, signed-in app stays a SPA",
      "Sentry tunnel, releases and source maps, with CI on every pull request",
    ],
    titleLink: "https://kaifinn.com",
    webDemo: "https://kaifinn.com",
    caseStudy: "kaifinn",
    icon: <Layers className="w-6 h-6" />,
    gradient: "from-fuchsia-500 to-indigo-600",
  },
  {
    title: "Condo Booking System",
    description:
      "Hourly booking system for my own condo in Phnom Penh, currently in progress and running on a test server. Guests book on the website with no account, pay a Bakong KHQR code for the exact amount through CutLuy, and receive a time-limited door code on Telegram once the payment is confirmed. Codebase is private; details available on request.",
    technologies: [
      "Go",
      "Nuxt 4",
      "PostgreSQL",
      "Tailwind CSS",
      "Telegram Bot API",
      "Docker",
    ],
    features: [
      "Database constraints that block overlapping bookings",
      "Bakong KHQR checkout with signature-verified payment webhook and a reconcile job for missed ones",
      "Encrypted, time-limited door code sent to the guest on Telegram",
      "Smart-lock integration and owner dashboard in progress",
    ],
    icon: <Layers className="w-6 h-6" />,
    gradient: "from-rose-400 to-orange-500",
  },
  {
    title: "Full-Stack Social & E-Learning Platform",
    description:
      "Team contribution to a multi-product startup ecosystem — a social feed with real-time notifications, an e-learning marketplace with course authoring and checkout, and cross-platform mobile apps, all backed by a shared Go API and PostgreSQL. Focused on real-time delivery, media processing, and caching at scale. Codebase is private; details available on request.",
    technologies: [
      "Go",
      "Fiber",
      "PostgreSQL",
      "Redis",
      "Nuxt.js",
      "Flutter",
      "Dart",
      "Server-Sent Events",
      "Docker",
    ],
    features: [
      "Real-time notifications via Server-Sent Events",
      "Cross-platform mobile app in Flutter with web feature parity",
      "Redis caching & rate limiting for high-traffic endpoints",
      "Image/video upload pipeline with compression & normalization",
    ],
    icon: <Layers className="w-6 h-6" />,
    gradient: "from-cyan-400 to-blue-600",
  },
  {
    title: "bongthom Admin API",
    description:
      "Early-stage admin API built from the ground up with Clean Architecture principles. Features real-time WebSocket communication for live updates, a PostgreSQL-backed data layer with sqlx, and comprehensive i18n/localization via go-i18n \u2014 laying a scalable foundation for production backend systems.",
    technologies: [
      "Go",
      "Fiber v3",
      "PostgreSQL",
      "WebSocket",
      "go-i18n",
      "sqlx",
      "zerolog",
    ],
    features: [
      "Clean Architecture (layered)",
      "Real-time WebSocket events",
      "i18n multi-language support",
      "Structured logging (zerolog)",
    ],
    github: "https://github.com/OuThorninvithyea/bongthom_v1",
    icon: <Database className="w-6 h-6" />,
    gradient: "from-emerald-400 to-teal-600",
  },
  {
    title: "HappyHourHunt",
    description:
      "Premium nightlife discovery platform for Phnom Penh. Features a real-time 'Swarm Map', custom data pipelines for venue scraping, and a high-performance universal UI.",
    video: "/assets/videos/nightlife-preview.mp4",
    poster: "/assets/videos/nightlife-poster.jpg",
    technologies: [
      "React Native",
      "Expo",
      "Firebase",
      "Tamagui",
      "Google Maps",
    ],
    features: [
      "🌍 Web Version: Instant browser access",
      "📱 Mobile Demo: Android & iOS via Expo Go",
      "🔍 Real-time venue discovery map",
      "✨ Premium dark-mode optimized UI",
    ],
    webDemo: "https://happyhourhunt.expo.app",
    mobileDemo: "https://expo.dev/@cheashawn/happyhourhunt",
    instructions:
      "Install Expo Go, open the Mobile link, and scan the QR code.",
    icon: <Zap className="w-6 h-6" />,
    gradient: "from-purple-500 to-pink-600",
  },
  {
    title: "Interactive Web Experience",
    description:
      "A premium, motion-rich web experience showcasing advanced frontend animations and interactive design patterns.",
    video: "/assets/videos/web-experience-preview.mp4",
    poster: "/assets/videos/web-experience-poster.jpg",
    technologies: [
      "React",
      "Framer Motion",
      "Tailwind CSS",
      "Video Integration",
    ],
    features: [
      "Advanced Animations",
      "Smooth Transitions",
      "Interactive UI",
      "Performance Optimized",
    ],
    webDemo: "https://anatomyclub.store/",
    icon: <Zap className="w-6 h-6" />,
    gradient: "from-blue-400 to-indigo-600",
  },
  {
    title: "ANATOMY",
    description:
      "Timeless fashion for the modern individual. Quality craftsmanship meets contemporary design. A premium e-commerce experience.",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=400&fit=crop",
    technologies: ["React", "Next.js", "Tailwind CSS", "E-commerce"],
    features: [
      "Premium Collections",
      "Modern Design",
      "Shopping Cart",
      "Responsive Layout",
    ],
    webDemo: "https://anatomyclub.store/",
    icon: <Code className="w-6 h-6" />,
    gradient: "from-gray-300 to-gray-500",
  },
  {
    title: "HUSTLE",
    description:
      "Premium Lifestyle & Gear designed for the modern explorer. Brand, Product, and Story woven into one seamless digital experience.",
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop",
    technologies: ["React", "Next.js", "Vercel", "Framer Motion"],
    features: [
      "Lifestyle Branding",
      "Storytelling UI",
      "High Performance",
      "Interactive Elements",
    ],
    webDemo: "https://hustle-website-seven.vercel.app/",
    icon: <Zap className="w-6 h-6" />,
    gradient: "from-gray-400 to-gray-600",
  },
  {
    title: "Ecom Web Agency",
    description:
      "High-converting, premium digital experiences that scale. Comprehensive solutions for modern e-commerce brands.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    technologies: ["Next.js", "Shopify", "Tailwind CSS", "CRO"],
    features: [
      "Strategy & Design",
      "Custom Development",
      "Growth Optimization",
      "Scalable Storefronts",
    ],
    webDemo: "https://website-agency-phi-beryl.vercel.app/",
    icon: <Database className="w-6 h-6" />,
    gradient: "from-gray-500 to-gray-700",
  },
];
