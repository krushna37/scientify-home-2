import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CtaButton } from "./Hero";
import { DESKTOP_LAYOUT, MOBILE_LAYOUT, STEPS } from "./approachData";

const DESKTOP_QUERY = "(min-width: 1100px)";
const SAMPLES = 900;

const useLayout = () => {
  const get = () => (window.matchMedia?.(DESKTOP_QUERY).matches ? DESKTOP_LAYOUT : MOBILE_LAYOUT);
  const [layout, setLayout] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia?.(DESKTOP_QUERY);
    if (!mq) return undefined;
    const onChange = () => setLayout(get());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return layout;
};

const useWidth = (ref) => {
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, [ref]);
  return width;
};

// Samples the route once: cumulative length, monotone y and the length where each icon sits.
const measurePath = (path, layout) => {
  const total = path.getTotalLength();
  const lens = new Float32Array(SAMPLES + 1);
  const monoY = new Float32Array(SAMPLES + 1);
  const pts = [];
  let maxY = -Infinity;
  for (let i = 0; i <= SAMPLES; i += 1) {
    const l = (total * i) / SAMPLES;
    const p = path.getPointAtLength(l);
    lens[i] = l;
    maxY = Math.max(maxY, p.y);
    monoY[i] = maxY;
    pts.push(p);
  }
  const thresholds = layout.steps.map(({ icon: [x, y] }) => {
    let best = 0;
    let bestD = Infinity;
    pts.forEach((p, i) => {
      const d = (p.x - x) ** 2 + (p.y - y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    return lens[best];
  });
  return { total, lens, monoY, thresholds };
};

const lengthAtY = (m, y) => {
  let lo = 0;
  let hi = SAMPLES;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (m.monoY[mid] < y) lo = mid + 1;
    else hi = mid;
  }
  return m.lens[lo];
};

const useRouteAnimation = ({ sectionRef, canvasRef, pathRef, stepRefs, ctaRef, layout, width }) => {
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const path = pathRef.current;
    if (!section || !canvas || !path || !width) return undefined;
    const k = width / layout.w;
    const canvasH = layout.h * k;
    const m = measurePath(path, layout);
    path.style.strokeDasharray = `${m.total} ${m.total}`;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let current = -1;
    let target = 0;
    let frame = 0;
    const lead = m.total * 0.004;

    const readTarget = () => {
      const vh = window.innerHeight;
      const rect = section.getBoundingClientRect();
      if (layout.pinned) {
        const range = section.offsetHeight - vh;
        const p = range > 0 ? Math.min(Math.max(-rect.top / range, 0), 1) : 1;
        return p * m.total;
      }
      const canvasTop = canvas.getBoundingClientRect().top;
      return lengthAtY(m, (vh * 0.62 - canvasTop) / k);
    };

    const apply = (len) => {
      path.style.strokeDashoffset = `${m.total - len}`;
      if (layout.pinned) {
        const idx = Math.round((len / m.total) * SAMPLES);
        const headY = m.monoY[Math.min(idx, SAMPLES)] * k;
        const vh = window.innerHeight;
        const pan = Math.min(Math.max(headY - vh * 0.55, 0), Math.max(canvasH - vh, 0));
        canvas.style.transform = `translate3d(0, ${-pan}px, 0)`;
      } else {
        canvas.style.transform = "";
      }
      m.thresholds.forEach((t, i) => {
        stepRefs.current[i]?.classList.toggle("is-on", len + lead >= t);
      });
      ctaRef.current?.classList.toggle("is-on", len >= m.total * 0.985);
    };

    const tick = () => {
      frame = 0;
      const diff = target - current;
      current = reduce || Math.abs(diff) < 0.5 ? target : current + diff * 0.16;
      apply(current);
      if (current !== target) frame = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      target = readTarget();
      if (!frame) frame = requestAnimationFrame(tick);
    };
    target = readTarget();
    current = target;
    apply(current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sectionRef, canvasRef, pathRef, stepRefs, ctaRef, layout, width]);
};

const pos = (x, y) => ({ left: `calc(${x} * var(--k))`, top: `calc(${y} * var(--k))` });

const Step = ({ step, data, index, innerRef }) => {
  const [ix, iy, is] = data.icon;
  const [lx, ly] = data.label;
  const [cx, cy, cw, ch] = data.card;
  return (
    <div ref={innerRef} className="so-appr-step" data-testid={`approach-step-${step.id}`}>
      <h3 className="so-appr-label" style={pos(lx, ly)}>
        {step.title.map((line, i) => (
          <span key={line}>
            {i === 0 && <span className="so-appr-num">{String(index + 1).padStart(2, "0")}. </span>}
            {line}
          </span>
        ))}
      </h3>
      <img
        className="so-appr-icon"
        src={`/assets/approach-${step.id}.png`}
        alt=""
        style={{ ...pos(ix - is / 2, iy - is / 2), width: `calc(${is} * var(--k))`, height: `calc(${is} * var(--k))` }}
      />
      <p
        className="so-appr-card"
        style={{ ...pos(cx, cy), width: `calc(${cw} * var(--k))`, minHeight: `calc(${ch} * var(--k))` }}
      >
        {step.text}
      </p>
    </div>
  );
};

export const ApproachSection = () => {
  const layout = useLayout();
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const pathRef = useRef(null);
  const ctaRef = useRef(null);
  const stepRefs = useRef([]);
  const sectionWidth = useWidth(sectionRef);
  const width = layout.pinned ? sectionWidth : Math.min(sectionWidth, 600);
  const k = width ? width / layout.w : 0;
  const canvasH = layout.h * k;

  useRouteAnimation({ sectionRef, canvasRef, pathRef, stepRefs, ctaRef, layout, width });

  const sectionStyle = layout.pinned && width ? { height: `calc(${canvasH * 1.1}px + 100vh)` } : undefined;
  const canvasStyle = {
    "--k": `${k}px`,
    "--label": layout.label,
    "--card": layout.cardText,
    height: width ? `${canvasH}px` : undefined,
    width: width ? `${width}px` : undefined,
  };

  return (
    <section
      ref={sectionRef}
      className={`so-appr ${layout.pinned ? "is-pinned" : "is-flow"}`}
      style={sectionStyle}
      data-testid="approach-section"
      aria-labelledby="approach-title"
    >
      <div className="so-appr-viewport">
        <div ref={canvasRef} className="so-appr-canvas" style={canvasStyle}>
          <header className="so-appr-head" style={{ top: `calc(${layout.head.y} * var(--k))` }}>
            <h2 id="approach-title" style={{ fontSize: `calc(${layout.head.title} * var(--k))` }} data-testid="approach-title">
              OUR MANUFACTURING APPROACH
            </h2>
            <p style={{ fontSize: `calc(${layout.head.sub} * var(--k))` }}>A Clear Process From Enquiry To Dispatch</p>
          </header>
          <svg className="so-appr-svg" viewBox={`0 0 ${layout.w} ${layout.h}`} aria-hidden="true">
            <path d={layout.path} className="so-appr-ghost" style={{ strokeWidth: layout.stroke }} />
            <path ref={pathRef} d={layout.path} className="so-appr-route" style={{ strokeWidth: layout.stroke }} />
          </svg>
          {STEPS.map((step, i) => (
            <Step
              key={`${layout.w}-${step.id}`}
              step={step}
              data={layout.steps[i]}
              index={i}
              innerRef={(el) => {
                stepRefs.current[i] = el;
              }}
            />
          ))}
          <div ref={ctaRef} className="so-appr-cta" style={{ top: `calc(${layout.cta.y} * var(--k))` }}>
            <CtaButton label="See Our Manufacturing Facility" href="#manufacturing-facility" variant="light" testId="approach-facility-btn" />
          </div>
        </div>
      </div>
    </section>
  );
};
