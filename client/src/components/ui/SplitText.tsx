import React from "react";

/**
 * Shared heading-reveal helpers.
 * Put aria-label on the parent heading; the split spans are aria-hidden.
 *
 *  <SplitChars />  → every letter gets [data-char]
 *  <SplitWords />  → every word gets [data-word]
 */
export const SplitChars: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(" ").map((word, wi, arr) => (
      <React.Fragment key={wi}>
        <span
          aria-hidden="true"
          className="inline-block overflow-hidden whitespace-nowrap pb-[0.18em] pr-[0.06em] align-bottom"
        >
          {Array.from(word).map((ch, ci) => (
            <span
              key={ci}
              data-char
              className="inline-block will-change-transform"
            >
              {ch}
            </span>
          ))}
        </span>
        {wi < arr.length - 1 ? " " : null}
      </React.Fragment>
    ))}
  </>
);

export const SplitWords: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(" ").map((word, wi, arr) => (
      <React.Fragment key={wi}>
        <span
          aria-hidden="true"
          className="inline-block overflow-hidden pb-[0.18em] pr-[0.04em] align-bottom"
        >
          <span data-word className="inline-block will-change-transform">
            {word}
          </span>
        </span>
        {wi < arr.length - 1 ? " " : null}
      </React.Fragment>
    ))}
  </>
);
