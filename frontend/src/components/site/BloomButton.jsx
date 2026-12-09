import { useRef } from "react";

const LEAF_PATH = "M5 0C8.5 3 9.2 8.4 5 14C0.8 8.4 1.5 3 5 0Z";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const spawnLeaves = (root, color) => {
  const layer = root.querySelector(".bb-leaves");
  if (!layer || prefersReducedMotion()) return;
  const { width, height } = root.getBoundingClientRect();
  const count = 10;
  for (let i = 0; i < count; i += 1) {
    const leaf = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    leaf.setAttribute("viewBox", "0 0 10 14");
    leaf.setAttribute("class", "bb-leaf");
    leaf.innerHTML = `<path d="${LEAF_PATH}" fill="${color}"/>`;
    const side = i % 2 === 0 ? -1 : 1;
    const startX = side < 0 ? Math.random() * 18 : width - Math.random() * 18;
    const startY = height * (0.2 + Math.random() * 0.6);
    const dx = side * (14 + Math.random() * 34);
    const dy = (Math.random() - 0.35) * 46;
    const rot = (Math.random() - 0.5) * 320;
    leaf.style.left = `${startX}px`;
    leaf.style.top = `${startY}px`;
    layer.appendChild(leaf);
    const anim = leaf.animate(
      [
        { transform: "translate(-50%,-50%) scale(0.2) rotate(0deg)", opacity: 0 },
        { opacity: 1, offset: 0.25 },
        {
          transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1) rotate(${rot}deg)`,
          opacity: 0,
        },
      ],
      { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.3,1)", delay: Math.random() * 120 }
    );
    anim.onfinish = () => leaf.remove();
  }
};

export const BloomButton = ({ as: Tag = "a", variant = "mint", className = "", children, onMouseEnter, ...rest }) => {
  const ref = useRef(null);
  const handleEnter = (e) => {
    spawnLeaves(ref.current, variant === "mint" ? "#1b4910" : "#3d7a2a");
    onMouseEnter?.(e);
  };
  return (
    <Tag ref={ref} className={`bb-root bb-${variant} ${className}`} onMouseEnter={handleEnter} {...rest}>
      {children}
      <span className="bb-leaves" aria-hidden="true" />
    </Tag>
  );
};

export const BloomSurface = ({ className = "", children }) => (
  <span className={`bb-surface ${className}`}>
    <span className="bb-fill" aria-hidden="true" />
    {children}
  </span>
);

export const SwapText = ({ children }) => (
  <span className="bb-text">
    <span className="bb-t1">{children}</span>
    <span className="bb-t2" aria-hidden="true">{children}</span>
  </span>
);
