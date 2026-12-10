import { useState } from "react";
import { Link } from "react-router-dom";
import { PRODUCT_CATEGORIES } from "./productCategories";

const canHover = () => window.matchMedia?.("(hover: hover)").matches;

const FlipCard = ({ cat }) => {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => {
    if (!canHover()) setFlipped((v) => !v);
  };
  return (
    <li className={`so-pcard ${flipped ? "is-flipped" : ""}`} data-testid={`product-card-${cat.slug}`}>
      <div
        className="so-pcard-inner"
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${cat.name}, ${cat.count} products. Show subcategories`}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((v) => !v);
          }
        }}
      >
        <div className="so-pcard-face so-pcard-front">
          <img src={`/assets/product-cats/${cat.slug}-front.webp`} alt={`${cat.name} – ${cat.count}/Product`} width="415" height="505" loading="lazy" />
        </div>
        <div className="so-pcard-face so-pcard-back" aria-hidden={!flipped}>
          <img src={`/assets/product-cats/${cat.slug}-back.webp`} alt={`${cat.name} subcategories`} width="415" height="505" loading="lazy" />
        </div>
      </div>
      <Link
        to={`/products/${cat.slug}`}
        className="so-pcard-more"
        aria-label={`See more ${cat.name} products`}
        onClick={(e) => e.stopPropagation()}
        data-testid={`product-card-${cat.slug}-see-more`}
      />
    </li>
  );
};

export const ProductCategoriesGrid = () => (
  <section className="so-pgrid" data-testid="product-categories-grid" aria-label="Product categories">
    <ul className="so-pgrid-list">
      {PRODUCT_CATEGORIES.map((cat) => (
        <FlipCard key={cat.slug} cat={cat} />
      ))}
    </ul>
  </section>
);
