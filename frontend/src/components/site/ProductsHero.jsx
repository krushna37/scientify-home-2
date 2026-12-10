import { CtaButton } from "./Hero";
import { MenuHeader } from "./MenuHeader";

const CIRCLES = [
  { id: "skincare", alt: "Skincare products: face wash, toners, serums, moisturisers and masks" },
  { id: "haircare", alt: "Hair care products: shampoos, conditioners, styling, serums, oils and masks" },
  { id: "colour", alt: "Colour cosmetics: foundations, face makeup, eyeshadow and lipsticks" },
];

export const ProductsHero = () => (
  <section className="so-phero" style={{ backgroundImage: "url(/assets/products-hero-bg.webp)" }} data-testid="products-hero">
    <MenuHeader />
    <div className="so-phero-body">
      <h1 className="so-phero-title" data-testid="products-hero-title">
        <span className="so-phero-l1">Cosmetic</span>
        <span className="so-phero-l2">Product</span>
      </h1>
      <p className="so-phero-p1">
        Discover Cosmetic Product Concepts For Building A New Brand Or Expanding An Existing Portfolio. Scientify
        Orgichem Pvt. Ltd. Supports Private Label, Third-Party And Contract Manufacturing Discussions For Skincare, Hair
        Care, Colour Cosmetics, Personal Care And Specialised Product Categories.
      </p>
      <p className="so-phero-p2">
        Start With The Category That Matches Your Brand Concept, Then Explore Its Subcategories And Product Options.
        From Cleansers, Creams And Serums To Shampoos, Lipsticks, Body Wash And Hospitality Toiletries, Use The
        Catalogue To Identify What You Want To Develop And Share Your Specifications For A Manufacturing Discussion.
      </p>
      <div className="so-phero-cta">
        <CtaButton label="Request A Quotation" to="/request-quotation" variant="light" testId="products-hero-quote-btn" />
      </div>
      <div className="so-phero-circles">
        {CIRCLES.map((c) => (
          <img
            key={c.id}
            src={`/assets/products-circle-${c.id}.webp`}
            alt={c.alt}
            width="290"
            height="290"
            className={`so-phero-circle is-${c.id}`}
            data-testid={`products-hero-circle-${c.id}`}
          />
        ))}
      </div>
    </div>
  </section>
);
