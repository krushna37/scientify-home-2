import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { BloomButton, BloomSurface, SwapText } from "./BloomButton";
import { NAV_ITEMS, NavPill } from "./Header";

const GridIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="3" y="3" width="7.5" height="7.5" rx="2.5" />
    <rect x="13.5" y="3" width="7.5" height="7.5" rx="2.5" />
    <rect x="3" y="13.5" width="7.5" height="7.5" rx="2.5" />
    <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.5" />
  </svg>
);

export const MenuHeader = ({ theme = "light" }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const isDark = theme === "dark";

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <header ref={ref} className="so-mheader" data-testid="menu-header">
      <Link to="/" className={`so-logo${isDark ? "" : " so-logo-light"}`} aria-label="Scientify Orgichem home" data-testid="menu-header-logo-link">
        <img src={isDark ? "/assets/logo-mark.png" : "/assets/logo-mark-white.png"} alt="" className="so-logo-mark" width="72" height="72" />
        <span className="so-logo-divider" aria-hidden="true" />
        <span className="so-logo-text">
          <span className="so-logo-name">SCIENTIFY ORGICHEM PVT. LTD.</span>
          <span className="so-logo-tag">COSMETICS MANUFACTURER</span>
        </span>
      </Link>
      <BloomButton
        as="button"
        type="button"
        variant={isDark ? "dark" : "light"}
        className="so-menu-pill"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        data-testid="menu-toggle-btn"
      >
        <BloomSurface>
          <span className="so-menu-pill-icon">{open ? <X size={24} strokeWidth={1.6} /> : <GridIcon />}</span>
          <SwapText>Menu</SwapText>
        </BloomSurface>
      </BloomButton>
      {open && (
        <nav className="so-mobile-nav so-menu-panel" aria-label="Site" data-testid="menu-panel">
          {NAV_ITEMS.map((item) => (
            <NavPill key={item.id} item={item} onClick={() => setOpen(false)} />
          ))}
        </nav>
      )}
    </header>
  );
};
