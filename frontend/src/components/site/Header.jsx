import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { BloomButton, BloomSurface, SwapText } from "./BloomButton";

export const NAV_ITEMS = [
  { label: "About Us", id: "about" },
  { label: "Products", id: "products", to: "/products" },
  { label: "Manufacturing Facility", id: "manufacturing-facility" },
  { label: "Quality & Certifications", id: "quality-certifications" },
  { label: "Custom Formulation & R&D", id: "custom-formulation" },
  { label: "Contact Us", id: "contact" },
];

const preventNav = (e) => e.preventDefault();

const Logo = () => (
  <a href="/" className="so-logo" data-testid="header-logo-link" aria-label="Scientify Orgichem home">
    <img src="/assets/logo-mark.png" alt="" className="so-logo-mark" width="72" height="72" />
    <span className="so-logo-divider" aria-hidden="true" />
    <span className="so-logo-text">
      <span className="so-logo-name">SCIENTIFY ORGICHEM PVT. LTD.</span>
      <span className="so-logo-tag">COSMETICS MANUFACTURER</span>
    </span>
  </a>
);

export const NavPill = ({ item, onClick }) => (
  <BloomButton
    {...(item.to
      ? { as: Link, to: item.to, onClick: () => onClick?.() }
      : {
          href: `#${item.id}`,
          onClick: (e) => {
            preventNav(e);
            onClick?.();
          },
        })}
    variant="mint"
    className="so-nav-pill"
    data-testid={`nav-${item.id}-btn`}
  >
    <BloomSurface>
      <SwapText>{item.label}</SwapText>
    </BloomSurface>
  </BloomButton>
);

export const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="so-header" data-testid="site-header">
      <Logo />
      <nav className="so-nav" aria-label="Primary" data-testid="desktop-nav">
        {NAV_ITEMS.map((item) => (
          <NavPill key={item.id} item={item} />
        ))}
      </nav>
      <BloomButton
        as="button"
        type="button"
        variant="mint"
        className="so-menu-btn"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        data-testid="mobile-menu-toggle"
      >
        <BloomSurface>
          <span className="so-menu-icon">{open ? <X size={22} /> : <Menu size={22} />}</span>
        </BloomSurface>
      </BloomButton>
      {open && (
        <nav className="so-mobile-nav" aria-label="Mobile" data-testid="mobile-nav">
          {NAV_ITEMS.map((item) => (
            <NavPill key={item.id} item={item} onClick={() => setOpen(false)} />
          ))}
        </nav>
      )}
    </header>
  );
};
