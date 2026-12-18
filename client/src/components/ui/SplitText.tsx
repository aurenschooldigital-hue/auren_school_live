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
        className="inline-block [overflow-y:clip] whitespace-nowrap pb-[0.18em] align-bottom"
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
        className="inline-block [overflow-y:clip] pb-[0.18em] align-bottom"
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
