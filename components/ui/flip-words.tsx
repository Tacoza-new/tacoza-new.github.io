"use client";
import { useEffect, useState } from "react";

const Letters = ({ word }: { word: string }) => (
  <>
    {word.split("").map((letter, i) => (
      <span key={i} className="flip-letter" style={{ animationDelay: `${i * 0.05}s` }}>
        {letter}
      </span>
    ))}
  </>
);

export const FlipWords = ({ words, duration = 3000 }: { words: string[]; duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setCount((c) => c + 1), duration);
    return () => clearInterval(timer);
  }, [duration]);

  const word = words[count % words.length];
  const previous = words[(count - 1 + words.length) % words.length];

  // The first word is plain text, so it shows before any script runs.
  return (
    <span className="relative inline-block text-stone-900">
      {count > 0 && (
        <span key={`out-${count}`} aria-hidden="true" className="flip-word-out absolute left-0 top-0">
          {previous}
        </span>
      )}
      <span key={count} className="inline-block whitespace-nowrap">
        {count === 0 ? word : <Letters word={word} />}
      </span>
    </span>
  );
};
