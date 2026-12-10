const FEATURES = [
  ["Science-Backed", "Formulations", "Effective, Stable And Skin-", "Friendly Solutions."],
  ["Carefully Selected", "Ingredients", "High-Quality And Skin-", "Compatible Actives."],
  ["Rigorous", "Testing", "Safety, Stability And", "Performance Checks."],
  ["Reliable", "Manufacturing", "Consistent Quality At", "Scale."],
  ["Market-Ready", "Products", "From Concept To A", "Consumer-Ready Range."],
];

const Feature = ({ data: [h1, h2, d1, d2], index }) => (
  <li className="so-cfeat-item" data-testid={`category-feature-${index + 1}`}>
    <img src={`/assets/category-features/feature-${index + 1}.png`} alt="" className="so-cfeat-icon" width="150" height="150" />
    <h3 className="so-cfeat-title">{h1}<br />{h2}</h3>
    <p className="so-cfeat-desc">{d1} {d2}</p>
  </li>
);

export const CategoryFeatures = () => (
  <section className="so-cfeat" data-testid="category-features">
    <p className="so-cfeat-eyebrow" data-testid="category-features-eyebrow">SKINCARE FORMULATION, QUALITY &amp; INNOVATION</p>
    <p className="so-cfeat-sub">Creating Skincare Products That Inspire Confidence</p>
    <h2 className="so-cfeat-heading" data-testid="category-features-heading">
      The Science Behind Exceptional<br />
      <span className="so-cfeat-mark">
        <img src="/assets/category-features/brush-stroke.png" alt="" className="so-cfeat-brush" aria-hidden="true" />
        Skincare Formulations
      </span>
    </h2>
    <p className="so-cfeat-text" data-testid="category-features-text">
      We Help Brands Develop High-Quality Skincare Products By Bringing Together Advanced Formulations, Carefully Selected Ingredients And Consistent Product Quality. From Cleansers And Moisturisers To Serums, Toners And Specialized Treatments, Every Formulation Is Designed With Texture, Performance, Skin Compatibility And Consumer Experience In Mind. Through Thoughtful Development, Testing And Manufacturing, We Help Transform Skincare Concepts Into Market-Ready Products.
    </p>
    <ul className="so-cfeat-list">
      {FEATURES.map((f, i) => <Feature key={f[0]} data={f} index={i} />)}
    </ul>
  </section>
);
