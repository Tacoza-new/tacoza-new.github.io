"use client";
import { useEffect, useRef, useState } from "react";

type Tab = { title: string; value: string; content: React.ReactNode };

export const Tabs = ({ tabs }: { tabs: Tab[] }) => {
  const [active, setActive] = useState(0);
  const [moved, setMoved] = useState(false);
  const [fanned, setFanned] = useState(false);
  const [wanted, setWanted] = useState([0]); // tabs opened or pointed at, so their pictures may load
  const [pill, setPill] = useState<React.CSSProperties>();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const want = (i: number) => setWanted((w) => (w.includes(i) ? w : [...w, i]));

  const select = (i: number) => {
    want(i);
    setActive(i);
    setMoved(true);
  };

  // Slide the dark pill to the selected tab
  useEffect(() => {
    const place = () => {
      const b = buttons.current[active];
      if (b) setPill({ left: b.offsetLeft, top: b.offsetTop, width: b.offsetWidth, height: b.offsetHeight });
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    select(next);
    buttons.current[next]?.focus();
  };

  // Selected card in front, the others behind it in their usual order
  const order = [active, ...tabs.map((_, i) => i).filter((i) => i !== active)];

  return (
    <>
      <div
        role="tablist"
        aria-label="Restaurant types"
        onKeyDown={onKeyDown}
        onMouseEnter={() => setFanned(true)}
        onMouseLeave={() => setFanned(false)}
        className="relative flex flex-wrap gap-2 md:w-fit"
      >
        {pill && <span aria-hidden="true" style={pill} className="tab-pill absolute rounded-full bg-stone-800" />}
        {tabs.map((tab, i) => (
          <button
            key={tab.value}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            id={`tab-${tab.value}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`panel-${tab.value}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            onMouseEnter={() => want(i)}
            className={`relative px-4 py-2.5 rounded-full text-sm sm:text-base transition-colors duration-300 ${
              i === active ? `text-white ${pill ? "" : "bg-stone-800"}` : "text-slate-700 ring-1 ring-inset ring-slate-200 md:ring-0 hover:text-black"
            }`}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <div className="tab-stack mt-6 md:mt-24" data-fanned={fanned}>
        {tabs.map((tab, i) => {
          const depth = order.indexOf(i);
          return (
            <div
              key={tab.value}
              id={`panel-${tab.value}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab.value}`}
              aria-hidden={depth !== 0}
              className={`tab-card ${wanted.includes(i) ? "" : "tab-card-wait"} ${depth ? "max-md:hidden" : moved ? "tab-card-front" : ""}`}
              style={{ "--depth": depth, zIndex: tabs.length - depth, opacity: depth < 3 ? 1 : 0 } as React.CSSProperties}
            >
              {tab.content}
            </div>
          );
        })}
      </div>
    </>
  );
};
