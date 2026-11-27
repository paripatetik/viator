"use client";

import { Fragment, useEffect, useRef, useState } from "react";

const LEAD_IN_VH = 16;
const STEP_VH = 95;
const TAIL_VH = 16;
const STICKY_TOP = "max(0px, calc(var(--header-h, 4rem) + 18px))";
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export default function BelievePanel({ items }) {
  const sectionRef = useRef(null);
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
      const viewport = window.innerHeight / 100;
      setStep(clamp((scrolled - LEAD_IN_VH * viewport) / (STEP_VH * viewport), 0, Math.max(0, count - 1)));
    };
    const scheduleMeasure = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure);
    measure();
    return () => {
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  return (
    <section ref={sectionRef} className="relative" style={{ height: `${height}vh` }}>
      <div className="sticky" style={{ top: STICKY_TOP }}>
        <div
          className="relative mx-auto grid w-full max-w-4xl items-center overflow-hidden rounded-[26px] px-6 py-10 text-center"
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
      <div className="relative rounded-[999px] border border-viator-pale-border bg-viator-pale px-8 py-6 shadow-[0_10px_24px_rgba(0,0,0,0.05)]">
        <span className={`absolute left-0 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs font-semibold text-white transition-colors duration-300 ${active ? "bg-viator-ink" : "bg-viator-sky"}`}>
          {index + 1}
        </span>
        <p className={`text-[19px] leading-relaxed transition-colors duration-300 lg:text-[22px] ${active ? "text-slate-900" : "text-slate-700"}`}>
          {children}
        </p>
      </div>
    </div>
  );
}
