import { useEffect, useRef, useState } from "react";
import { CtaButton } from "./Hero";

const COLOUR_TEXT =
  "Explore Colour Cosmetics Designed For Everyday Beauty, Special Looks And Professional Use. Our Category Includes Foundations, Lipsticks, Eye Makeup And Face Makeup, With Customisation To Match Your Brand's Vision.";
const SUN_TEXT =
  "Explore Sun Care Solutions That Protect, Hydrate And Soothe. Our Category Includes Sunscreen Creams, Gels, Sticks And After-Sun Care, With Effective And Skin-Friendly Formulations For Your Brand.";

const CATEGORIES = [
  {
    id: "skincare",
    title: ["Skincare &", "Advanced", "Beauty"],
    text: "Explore Skincare Essentials For Everyday Routines And Specialised Beauty Needs. Our Category Includes Face Washes, Toners, Serums, Moisturisers And Masks, With Options To Support Your Brand's Product Range.",
  },
  {
    id: "hair-scalp",
    title: ["Hair & Scalp", "Care"],
    text: "Explore Hair Care Solutions Designed For Cleansing, Conditioning, Repairing And Styling. Our Category Includes Shampoos, Conditioners, Hair Masks, Oils, Serums And Styling Products To Build A Complete Hair Care Range For Your Brand.",
  },
  {
    id: "bath-body",
    title: ["Bath, Body &", "Personal Care"],
    text: "Explore Bath And Body Care Essentials For A Refreshing, Nourishing And Feel-Good Experience. Our Category Includes Body Washes, Shower Products, Lotions, Oils And Scrubs, With Customised Solutions For Your Brand.",
  },
  { id: "colour-cosmetics", title: ["Colour Cosmetics"], text: COLOUR_TEXT },
  { id: "grooming-fragrances", title: ["Grooming &", "Fragrances"], text: SUN_TEXT },
  { id: "baby-kids", title: ["Baby, Kids &", "Family Care"], text: COLOUR_TEXT },
  { id: "professional-botanical", title: ["Professional &", "Botanical Care"], text: SUN_TEXT },
  { id: "collections-amenities", title: ["Cosmetic", "Collections &", "Amenities"], text: COLOUR_TEXT },
];

const useScrollIndex = (ref, count) => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = el.offsetHeight - window.innerHeight;
      const progress = range > 0 ? Math.min(Math.max(-rect.top / range, 0), 0.9999) : 0;
      setIndex(Math.floor(progress * count));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, count]);
  return index;
};

const stateOf = (i, active) => (i === active ? "is-active" : i < active ? "is-past" : "is-next");

const CategoriesHead = ({ testId }) => (
  <header className="so-cats-head">
    <h2 className="so-cats-title" data-testid={testId}>
      EXPLORE OUR PRODUCT CATEGORIES
    </h2>
    <p className="so-cats-sub">Find The Right Products For Your Brand</p>
  </header>
);

const MobileCategories = () => (
  <div className="so-cats-mobile" data-testid="categories-mobile-list">
    {CATEGORIES.map((c, i) => (
      <article key={c.id} className={`so-cats-m ${i % 2 === 1 ? "is-dark" : ""}`} data-testid={`category-mobile-${c.id}`}>
        {i === 0 && <CategoriesHead testId="categories-title-mobile" />}
        <img src={`/assets/categories/${c.id}.webp`} alt={c.title.join(" ")} width="560" height="700" loading="lazy" className="so-cats-m-img" />
        <h3 className="so-cats-name is-active">
          <span className="so-cats-num">{i + 1}.</span>
          <span className="so-cats-lines">
            {c.title.map((line) => (
              <span key={line} className="so-cats-line">{line}</span>
            ))}
          </span>
        </h3>
        <p className="so-cats-m-text">{c.text}</p>
        <CtaButton
          label="View All Product Categories"
          href="#products"
          variant={i % 2 === 1 ? "light" : "dark"}
          testId={`category-mobile-cta-${c.id}`}
        />
      </article>
    ))}
  </div>
);

export const CategoriesSection = () => {
  const ref = useRef(null);
  const active = useScrollIndex(ref, CATEGORIES.length);
  const dark = active % 2 === 1;

  return (
    <section
      ref={ref}
      className={`so-cats ${dark ? "is-dark" : ""}`}
      style={{ "--cat-count": CATEGORIES.length }}
      data-testid="categories-section"
      aria-label="Explore our product categories"
    >
      <MobileCategories />
      <div className="so-cats-sticky">
        <div className="so-cats-box">
          <CategoriesHead testId="categories-title" />

          <div className="so-cats-frame" data-testid="categories-image-frame">
            {CATEGORIES.map((c, i) => (
              <img
                key={c.id}
                src={`/assets/categories/${c.id}.webp`}
                alt={c.title.join(" ")}
                width="560"
                height="700"
                className={`so-cats-img ${stateOf(i, active)}`}
                loading={i < 2 ? "eager" : "lazy"}
                data-testid={`category-image-${c.id}`}
              />
            ))}
          </div>

          <div className="so-cats-titles">
            {CATEGORIES.map((c, i) => (
              <h3
                key={c.id}
                className={`so-cats-name ${stateOf(i, active)}`}
                aria-hidden={i !== active}
                data-testid={`category-title-${c.id}`}
              >
                <span className="so-cats-num">{i + 1}.</span>
                <span className="so-cats-lines">
                  {c.title.map((line, li) => (
                    <span key={line} className="so-cats-line" style={{ "--d": `${li * 0.08}s` }}>
                      {line}
                    </span>
                  ))}
                </span>
              </h3>
            ))}
          </div>

          <div className="so-cats-details">
            {CATEGORIES.map((c, i) => (
              <div
                key={c.id}
                className={`so-cats-detail ${stateOf(i, active)}`}
                aria-hidden={i !== active}
                data-testid={`category-detail-${c.id}`}
              >
                <p className="so-cats-text">{c.text}</p>
                <div className="so-cats-cta">
                  <CtaButton
                    label="View All Product Categories"
                    href="#products"
                    variant={i % 2 === 1 ? "light" : "dark"}
                    testId={`category-cta-${c.id}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
