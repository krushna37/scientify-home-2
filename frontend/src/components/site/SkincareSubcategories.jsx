import { useEffect, useRef } from "react";
import { CtaButton } from "./Hero";

const SUBCATS = [
  ["face-washes", "Face Washes And Cleansers"],
  ["toners", "Toners, Essences & Facial Mists"],
  ["serums", "Face Serums & Treatments"],
  ["moisturisers", "Face Moisturisers, Creams & Gels"],
  ["masks", "Face Masks"],
  ["scrubs", "Face Scrubs & Exfoliators"],
  ["eye-care", "Eye Care"],
  ["face-neck", "Specialised Face & Neck Care"],
];
const LAST = SUBCATS.length - 1;

const useWheelProgress = (wrapRef, sectionRef, titleRefs) => {
  useEffect(() => {
    let frame = 0;
    let current = 0;
    const target = () => {
      const r = wrapRef.current.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const t = span > 0 ? Math.min(Math.max(-r.top / span, 0), 1) : 0;
      return Math.min(Math.max(t * (LAST + 0.6) - 0.3, 0), LAST);
    };
    const paint = () => {
      sectionRef.current.style.setProperty("--p", current.toFixed(4));
      titleRefs.current.forEach((el, i) => {
        const d = i - current;
        el.style.opacity = Math.max(0, 1 - Math.abs(d) * 1.6).toFixed(3);
        el.style.transform = `translateY(${(d * 40).toFixed(2)}px)`;
      });
    };
    const tick = () => {
      const goal = target();
      current += (goal - current) * 0.12;
      if (Math.abs(goal - current) < 0.001) current = goal;
      paint();
      frame = current === goal ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(tick); };
    current = target();
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [wrapRef, sectionRef, titleRefs]);
};

export const SkincareSubcategories = () => {
  const wrapRef = useRef(null);
  const sectionRef = useRef(null);
  const titleRefs = useRef([]);
  useWheelProgress(wrapRef, sectionRef, titleRefs);

  return (
    <div className="so-subcat-wrap" ref={wrapRef} data-testid="skincare-subcategories">
      <section className="so-subcat" ref={sectionRef}>
        <img src="/assets/category-heroes/skincare.webp" alt="" className="so-subcat-bg" aria-hidden="true" />
        <div className="so-subcat-ring" aria-hidden="true">
          {SUBCATS.map(([key, label], i) => (
            <div key={key} className="so-subcat-orb" style={{ "--i": i }} data-testid={`subcat-orb-${key}`}>
              <img src={`/assets/skincare-subcats/${key}.webp`} alt={label} />
            </div>
          ))}
        </div>
        <div className="so-subcat-center">
          <div className="so-subcat-titles">
            {SUBCATS.map(([key, label], i) => (
              <h3 key={key} ref={(el) => { titleRefs.current[i] = el; }} className="so-subcat-title" data-testid={`subcat-title-${key}`}>
                {label}
              </h3>
            ))}
          </div>
          <CtaButton label="View All Products" to="/products" variant="light" testId="subcat-view-all-btn" />
        </div>
      </section>
    </div>
  );
};
