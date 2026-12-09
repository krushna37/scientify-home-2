import { useEffect, useRef } from "react";

const RIBBON_PATH = "M-120 612.5C600 251.8 1320 264.8 2040 348.2";
const PHRASES = ["FROM IDEA TO INNOVATION", "MADE FOR YOUR SUCCESS"];
const SEGMENT = `${PHRASES.map((p) => `${p}  ●  `).join("")}`;
const REPEAT = 6;
const SPEED = 70;

const useRibbonMarquee = (textPathRef, measureRef) => {
  useEffect(() => {
    const textPath = textPathRef.current;
    const measure = measureRef.current;
    if (!textPath || !measure) return undefined;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let segment = measure.getComputedTextLength() || 1600;
    let offset = 0;
    let last = performance.now();
    let lastScroll = window.scrollY;
    let boost = 0;
    let frame;
    const onResize = () => { segment = measure.getComputedTextLength() || segment; };
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const scrollDelta = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      boost += (Math.min(Math.abs(scrollDelta) * 6, 600) - boost) * 0.08;
      offset = (offset + (SPEED + boost) * dt) % segment;
      textPath.setAttribute("startOffset", `${-offset - segment}`);
      frame = requestAnimationFrame(tick);
    };
    if (!reduce) frame = requestAnimationFrame(tick);
    document.fonts?.ready.then(onResize);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, [textPathRef, measureRef]);
};

const Ribbon = () => {
  const textPathRef = useRef(null);
  const measureRef = useRef(null);
  useRibbonMarquee(textPathRef, measureRef);
  return (
    <div className="so-ribbon" aria-hidden="true">
      <svg viewBox="0 0 1920 760" preserveAspectRatio="xMidYMid slice" className="so-ribbon-svg">
        <defs>
          <path id="soRibbonCurve" d={RIBBON_PATH} />
        </defs>
        <path d={RIBBON_PATH} className="so-ribbon-band" />
        <text className="so-ribbon-text" dominantBaseline="central">
          <textPath ref={textPathRef} href="#soRibbonCurve" startOffset="0">
            {SEGMENT.repeat(REPEAT)}
          </textPath>
        </text>
        <text ref={measureRef} className="so-ribbon-text" visibility="hidden">
          {SEGMENT}
        </text>
      </svg>
    </div>
  );
};

export const PartnerSection = () => (
  <section className="so-partner" data-testid="partner-section" aria-labelledby="partner-title">
    <Ribbon />
    <p className="so-sr-only">From Idea To Innovation. Made For Your Success.</p>
    <div className="so-partner-content">
      <h2 id="partner-title" className="so-partner-label" data-testid="partner-title">
        YOUR COSMETIC MANUFACTURING PARTNER
      </h2>
      <p className="so-partner-sub" data-testid="partner-subtitle">
        From Product Idea To A Brand-Ready Cosmetic Range
      </p>
      <p className="so-partner-text" data-testid="partner-description">
        We Help Bring Your Cosmetic Ideas To Life Through Tailored Formulation, Packaging, Sampling And
        Manufacturing Solutions Designed Around Your Brand&apos;s Requirements.
      </p>
    </div>
  </section>
);
