import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MacBookMockup from "../ui/MacBookMockup";

// Carousel of page screenshots, each shown inside the MacBook mockup.
// Captions come from the case-study data and only describe what is visible.
const FeatureGallery = ({ features, note, Text }) => {
  const [index, setIndex] = useState(0);
  if (!features?.length) return null;
  const count = features.length;
  const current = features[index];
  const go = (i) => setIndex((i + count) % count);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Kaifinn pages and features"
    >
      <MacBookMockup>
        <img
          key={current.id}
          src={current.image}
          alt={`${current.title}: ${current.caption}`}
          loading="lazy"
          width="1440"
          height="900"
        />
      </MacBookMockup>

      <div className="mt-4 flex items-start gap-3">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous feature"
          className="mt-0.5 shrink-0 rounded-full border border-slate-200 dark:border-slate-700 p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <ChevronLeft size={16} aria-hidden="true" />
        </button>
        <div className="min-w-0 flex-1" aria-live="polite">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {current.title}
            <span className="ml-2 font-mono text-xs font-normal text-slate-500 dark:text-slate-400">
              {index + 1} / {count}
            </span>
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            <Text>{current.caption}</Text>
          </p>
          {current.built && (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold">In my role: </span>
              <Text>{current.built}</Text>
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next feature"
          className="mt-0.5 shrink-0 rounded-full border border-slate-200 dark:border-slate-700 p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Choose a feature">
        {features.map((f, i) => (
          <li key={f.id}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={f.title}
              aria-current={i === index ? "true" : undefined}
              className={`block w-[72px] overflow-hidden rounded-md border-2 ${
                i === index
                  ? "border-primary-600"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={f.image}
                alt=""
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top bg-slate-100 dark:bg-slate-800"
              />
            </button>
          </li>
        ))}
      </ul>

      {note && (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          <Text>{note}</Text>
        </p>
      )}
    </div>
  );
};

export default FeatureGallery;
