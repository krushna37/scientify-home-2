import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { BloomButton, BloomSurface, SwapText } from "./BloomButton";

const FEATURES = [
  { icon: "/assets/natural-food.png", label: "Private Label", id: "private-label" },
  { icon: "/assets/labs.png", label: "Custom Formulation", id: "custom-formulation" },
  { icon: "/assets/package-open.png", label: "Flexible Manufacturing", id: "flexible-manufacturing" },
  { icon: "/assets/setting-01.png", label: "Quality Focus", id: "quality-focus" },
];

export const CtaButton = ({ label, href, to, testId, className = "", variant = "dark" }) => (
  <BloomButton
    {...(to ? { as: Link, to } : { href, onClick: (e) => e.preventDefault() })}
    variant={variant}
    className={`so-cta ${className}`}
    data-testid={testId}
  >
    <BloomSurface className="so-cta-icon">
      <span className="so-cta-arrows" aria-hidden="true">
        <ArrowRight className="so-arrow-a" strokeWidth={2} />
        <ArrowRight className="so-arrow-b" strokeWidth={2} />
      </span>
    </BloomSurface>
    <BloomSurface className="so-cta-label">
      <SwapText>{label}</SwapText>
    </BloomSurface>
  </BloomButton>
);

const Features = () => (
  <ul className="so-features" data-testid="hero-features">
    {FEATURES.map((f) => (
      <li key={f.id} className="so-feature" data-testid={`feature-${f.id}`}>
        <img src={f.icon} alt="" width="40" height="40" />
        <span>{f.label}</span>
      </li>
    ))}
  </ul>
);

export const Hero = () => (
  <section className="so-hero" data-testid="hero-section">
    <div className="so-hero-content">
      <h1 className="so-hero-title" data-testid="hero-title">
        Private Label &amp; Third Party <br className="so-br" />
        Cosmetic Manufacturing <br className="so-br" />
        <span className="so-highlight">
          In India
          <img src="/assets/highlight.png" alt="" aria-hidden="true" className="so-highlight-mark" />
        </span>
      </h1>
      <div className="so-hero-copy" data-testid="hero-description">
        <p>
          Scientify Orgichem Pvt. Ltd. Is An Ahmedabad-Based Manufacturer Offering Private Label, Third-Party And
          Contract Cosmetic Manufacturing. We Help Brands Turn Product Ideas Into Market-Ready Cosmetic Ranges.
        </p>
        <p>
          From Skincare And Hair Care To Body Care, Colour Cosmetics And Personal Care, We Offer Manufacturing
          Solutions Tailored To Your Brand. Discuss Formulations, Packaging, Sampling And Production With Our Team.
        </p>
      </div>
      <CtaButton label="Explore Our Product Categories" href="#products" testId="hero-explore-products-btn" />
      <Features />
    </div>
    <div className="so-hero-media">
      <img
        src="/assets/hero-lab.webp"
        alt="Cosmetic scientist examining samples under a microscope beside skincare products"
        width="837"
        height="779"
        data-testid="hero-image"
      />
    </div>
  </section>
);
