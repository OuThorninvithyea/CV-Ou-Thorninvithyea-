import React from "react";

const Box = ({ x, y, w = 150, h = 48, label, sub }) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="10"
      className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-600"
      strokeWidth="1.5"
    />
    <text
      x={x + w / 2}
      y={y + (sub ? 20 : 29)}
      textAnchor="middle"
      className="fill-slate-900 dark:fill-slate-100"
      fontSize="13"
      fontWeight="600"
    >
      {label}
    </text>
    {sub && (
      <text
        x={x + w / 2}
        y={y + 36}
        textAnchor="middle"
        className="fill-slate-500 dark:fill-slate-400"
        fontSize="10.5"
      >
        {sub}
      </text>
    )}
  </g>
);

const Arrow = ({ d, dashed = false }) => (
  <path
    d={d}
    fill="none"
    className="stroke-slate-400 dark:stroke-slate-500"
    strokeWidth="1.5"
    strokeDasharray={dashed ? "4 4" : undefined}
    markerEnd="url(#arrowhead)"
  />
);

const ArchitectureDiagram = () => (
  <svg
    viewBox="0 0 640 215"
    role="img"
    aria-label="Architecture: the browser reaches the Nuxt server and the Go API through Cloudflare. The Nuxt server also calls the Go API. Errors go to Sentry through a same-origin tunnel on the Nuxt server."
    className="w-full h-auto"
  >
    <defs>
      <marker
        id="arrowhead"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M 0 0 L 10 5 L 0 10 z" className="fill-slate-400 dark:fill-slate-500" />
      </marker>
    </defs>

    <Box x={10} y={20} label="Browser" sub="Nuxt 4 / Vue app" />
    <Box x={245} y={20} label="Cloudflare" sub="proxy, CDN, media storage" w={160} />
    <Box x={480} y={20} label="Nuxt server" sub="Nitro: SSR + SPA shell" w={150} />
    <Box x={245} y={150} label="Go REST API" sub="REST, SSE, WebSocket" w={160} />
    <Box x={480} y={150} label="Sentry" sub="errors, releases, vitals" w={150} />

    <Arrow d="M160 44 H243" />
    <Arrow d="M405 44 H478" />
    <Arrow d="M290 68 V148" />
    <Arrow d="M500 68 V110 H350 V148" />
    <Arrow d="M555 68 V148" dashed />

    <text x="282" y="112" textAnchor="end" className="fill-slate-500 dark:fill-slate-400" fontSize="10.5">
      API calls
    </text>
    <text x="360" y="104" className="fill-slate-500 dark:fill-slate-400" fontSize="10.5">
      server-side calls
    </text>
    <text x="548" y="132" textAnchor="end" className="fill-slate-500 dark:fill-slate-400" fontSize="10.5">
      /monitoring tunnel
    </text>
  </svg>
);

export default ArchitectureDiagram;
