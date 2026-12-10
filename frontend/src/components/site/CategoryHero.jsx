import { MenuHeader } from "./MenuHeader";
import { CtaButton } from "./Hero";

export const CategoryHero = ({ name, slug }) => (
  <section className="so-chero" data-testid="category-hero">
    <MenuHeader theme="dark" />
    <div className="so-chero-copy">
      <h1 className="so-chero-title" data-testid="category-hero-title">
        <span className="so-chero-name">{name}</span>
        <span className="so-chero-coll">Collection</span>
      </h1>
      <p className="so-chero-tags" data-testid="category-hero-tags">
        <span>Natural Care</span>
        <span className="so-chero-pipe" aria-hidden="true">|</span>
        <span>Healthy Skin</span>
        <span className="so-chero-pipe" aria-hidden="true">|</span>
        <span>Lasting Glow</span>
      </p>
      <p className="so-chero-reveal-label">Reveal Your</p>
      <p className="so-chero-reveal">Natural Beauty</p>
      <div className="so-chero-cta-wrap">
        <CtaButton label="Request A Quotation" to="/request-quotation" testId="category-hero-quote-btn" />
      </div>
    </div>
    <img
      src={`/assets/category-heroes/${slug}.webp`}
      alt={`${name} products`}
      className="so-chero-img"
      fetchpriority="high"
      data-testid="category-hero-image"
    />
  </section>
);
