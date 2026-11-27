"use client";

import { Fragment, useEffect, useRef, useState } from "react";

const LEAD_IN_VH = 16;
const STEP_VH = 95;
const TAIL_VH = 16;
const STICKY_TOP = "max(0px, calc(var(--header-h, 4rem) + 18px))";
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export default function BelievePanel({ items }) {
  const sectionRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const viewportRef = useRef(null);
  const [mobilePanelHeight, setMobilePanelHeight] = useState(0);
  const [mobileOffset, setMobileOffset] = useState(0);
  const [step, setStep] = useState(0);
  const count = items.length;
  const height = 100 + LEAD_IN_VH + Math.max(0, count - 1) * STEP_VH + TAIL_VH;

  useEffect(() => {
    const section = sectionRef.current;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const stickyTop = parseFloat(getComputedStyle(section.firstElementChild).top);
      const scrolled = stickyTop - section.getBoundingClientRect().top;
      const viewport = viewportRef.current.offsetHeight / 100;
      const nextStep = clamp((scrolled - LEAD_IN_VH * viewport) / (STEP_VH * viewport), 0, Math.max(0, count - 1));
      setStep(nextStep);
      if (window.innerWidth < 768 && count) {
        const cards = mobileTrackRef.current.children;
        setMobilePanelHeight(Math.max(...Array.from(cards, (card) => card.offsetHeight)) + 48);
        const lower = Math.floor(nextStep);
        const upper = Math.min(count - 1, lower + 1);
        const activeTop = cards[lower].offsetTop + (cards[upper].offsetTop - cards[lower].offsetTop) * (nextStep - lower);
        setMobileOffset(cards[0].offsetTop - activeTop);
      }
    };
    const scheduleMeasure = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure);
    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(mobileTrackRef.current);
    observer.observe(viewportRef.current);
    measure();
    return () => {
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [count, height]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[var(--belief-mobile-height)] md:h-[var(--belief-desktop-height)]"
      style={{
        "--belief-mobile-height": `calc(${LEAD_IN_VH + Math.max(0, count - 1) * STEP_VH}svh + ${mobilePanelHeight || 400}px)`,
        "--belief-desktop-height": `${height}svh`,
      }}
    >
      <div className="sticky" style={{ top: STICKY_TOP }}>
        <div
          className="relative -mx-2 overflow-hidden md:hidden"
          style={{ height: mobilePanelHeight || "auto" }}
        >
          <div
            ref={mobileTrackRef}
            className="relative flex flex-col gap-8 px-1 py-6"
            style={{ transform: `translateY(${mobileOffset}px)` }}
          >
            {items.map((text, index) => (
              <Belief key={text} index={index} step={step}>{text}</Belief>
            ))}
          </div>
        </div>
        <div
          className="relative mx-auto hidden w-full max-w-4xl md:grid items-center overflow-hidden rounded-[26px] px-6 py-10 text-center"
          style={{
            height: `calc(100vh - ${STICKY_TOP} - 18px)`,
            gridTemplateRows: Array.from({ length: Math.max(0, count * 2 - 1) }, (_, i) => i % 2 ? "1fr" : "auto").join(" "),
          }}
        >
          {items.map((text, index) => (
            <Fragment key={text}>
              <Belief index={index} step={step}>{text}</Belief>
              {index < count - 1 && (
                <div aria-hidden className="w-[2px] justify-self-center self-stretch rounded-full bg-viator-line/90" />
              )}
            </Fragment>
          ))}
        </div>
      </div>
      <div ref={viewportRef} aria-hidden="true" className="pointer-events-none absolute top-0 h-svh w-0 invisible" />
    </section>
  );
}

function Belief({ index, step, children }) {
  const proximity = clamp(1 - Math.abs(index - step), 0, 1);
  const emphasis = proximity * proximity * (3 - 2 * proximity);
  const active = emphasis > 0.7;

  return (
    <div
      className="relative"
      style={{
        opacity: 0.22 + 0.78 * emphasis,
        filter: `blur(${(1 - emphasis) * 10}px)`,
        transform: `scale(${0.985 + 0.02 * emphasis})`,
        willChange: "transform, filter, opacity",
      }}
    >
      <div className="relative rounded-3xl border border-viator-pale-border bg-viator-pale px-5 py-7 md:rounded-[999px] md:px-8 md:py-6 shadow-[0_10px_24px_rgba(0,0,0,0.05)]">
        <span className={`absolute left-0 top-1/2 hidden md:flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs font-semibold text-white transition-colors duration-300 ${active ? "bg-viator-ink" : "bg-viator-sky"}`}>
          {index + 1}
        </span>
        <p className={`text-left text-[20px] leading-[1.65] md:text-center md:text-[19px] md:leading-relaxed transition-colors duration-300 lg:text-[22px] ${active ? "text-slate-900" : "text-slate-700"}`}>
          {children}
        </p>
      </div>
    </div>
  );
}
