import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { X, ExternalLink, Lock, PlayCircle, Monitor } from "lucide-react";
import useFocusTrap from "../../hooks/useFocusTrap";
import ArchitectureDiagram from "./ArchitectureDiagram";

const SPLIT = /(\[CONFIRM:[^\]]*\])/g;

// Renders text, turning "[CONFIRM: ...]" markers into visible amber chips so a
// draft can't be mistaken for finished copy.
export const Text = ({ children }) => {
  if (typeof children !== "string") return children;
  return children.split(SPLIT).map((part, i) =>
    part.startsWith("[CONFIRM:") ? (
      <mark
        key={i}
        data-testid="confirm-marker"
        className="rounded bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200 px-1 py-0.5 text-[0.85em] font-mono"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    ),
  );
};

const Label = ({ children }) => (
  <h4 className="text-xs font-mono uppercase tracking-wider text-primary-600 dark:text-primary-400 mb-2">
    {children}
  </h4>
);

const CaseStudy = ({ study, onClose }) => {
  const trapRef = useFocusTrap(true);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  const titleId = `case-study-title-${study.id}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-6 overflow-y-auto"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={trapRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-3xl bg-white dark:bg-slate-900 sm:rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-3 right-3 p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X size={18} />
        </button>

        <div className="p-6 sm:p-8 space-y-8">
          <header>
            <p className="text-xs font-mono text-primary-600 dark:text-primary-400 mb-2">
              # Case study
            </p>
            <h3
              id={titleId}
              className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight"
            >
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-4"
              >
                {study.title}
              </a>
            </h3>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              <Text>{study.oneLiner}</Text>
            </p>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              <Text>{study.role}</Text> · {study.company} ·{" "}
              <Text>{study.dates}</Text>
            </p>
          </header>

          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 overflow-hidden shadow-sm">
              <div
                className="flex items-center gap-2 px-3 py-2 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
                aria-hidden="true"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                <span className="ml-2 flex-1 truncate rounded-md bg-white dark:bg-slate-800 px-2 py-0.5 text-[11px] text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                  kaifinn.com
                </span>
              </div>
              <div className="aspect-[16/10] bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                {study.hero.image ? (
                  <img
                    src={study.hero.image}
                    alt={study.hero.alt}
                    loading="lazy"
                    width="1440"
                    height="900"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="p-3 text-center text-xs text-slate-500 dark:text-slate-400">
                    <Monitor
                      className="mx-auto mb-2"
                      size={22}
                      aria-hidden="true"
                    />
                    <Text>{study.hero.placeholder}</Text>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <section>
                <Label>Problem</Label>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <Text>{study.problem}</Text>
                </p>
              </section>
              <section>
                <Label>My role</Label>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                  {study.roleBullets.map((b) => (
                    <li key={b}>
                      <Text>{b}</Text>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          <section>
            <Label>Stack</Label>
            <div className="flex flex-wrap gap-1.5">
              {study.stack.map((t) => (
                <span
                  key={t}
                  className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-md text-xs font-mono border border-slate-200 dark:border-slate-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </section>

          <section>
            <Label>Architecture</Label>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 bg-slate-50 dark:bg-slate-950/40">
              <ArchitectureDiagram />
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              <Text>{study.architecture.caption}</Text>
            </p>
          </section>

          <section>
            <Label>Challenges and trade-offs</Label>
            <div className="space-y-4">
              {study.challenges.map((c) => (
                <article
                  key={c.title}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-4"
                >
                  <h5 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                    {c.title}
                  </h5>
                  <dl className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {[
                      ["What I did", c.decision],
                      ["Trade-off", c.tradeoff],
                      ["Result", c.result],
                    ].map(([term, text]) => (
                      <div key={term}>
                        <dt className="inline font-medium text-slate-900 dark:text-slate-100">
                          {term}:{" "}
                        </dt>
                        <dd className="inline">
                          <Text>{text}</Text>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </section>

          <section>
            <Label>Results</Label>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
              {study.results.map((r) => (
                <li key={r}>
                  <Text>{r}</Text>
                </li>
              ))}
            </ul>
          </section>

          {study.links.video.src && (
            <section>
              <Label>Demo video</Label>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <video
                  src={study.links.video.src}
                  poster={study.links.video.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  aria-label="Kaifinn demo: scrolling the public feed and opening a public post"
                  className="w-full sm:w-[480px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800"
                />
                <p className="text-sm text-slate-600 dark:text-slate-400 sm:pt-2">
                  {study.links.video.caption}
                </p>
              </div>
            </section>
          )}

          <section>
            <Label>Links</Label>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={study.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
              >
                <ExternalLink size={12} /> Live site
              </a>
              {study.links.video.url && (
                <a
                  href={study.links.video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <PlayCircle size={12} /> Demo video
                </a>
              )}
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <Lock size={12} aria-hidden="true" /> {study.links.repoNote}
              </span>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
};

export default CaseStudy;
