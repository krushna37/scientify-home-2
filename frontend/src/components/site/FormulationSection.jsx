import { BloomButton, BloomSurface, SwapText } from "./BloomButton";

const LINKS = [
  { id: "custom-formulation", label: "Custom Formulation & R&D", icon: "/assets/fqp-icon-1.png" },
  { id: "manufacturing-facility", label: "Manufacturing Facility", icon: "/assets/fqp-icon-2.png" },
  { id: "quality-certifications", label: "Quality Control & Certifications", icon: "/assets/fqp-icon-3.png" },
];

const LinkButton = ({ link }) => (
  <BloomButton
    href={`#${link.id}`}
    variant="outline"
    className="so-fqp-btn"
    onClick={(e) => e.preventDefault()}
    data-testid={`fqp-${link.id}-btn`}
  >
    <BloomSurface>
      <img src={link.icon} alt="" width="50" height="44" className="so-fqp-icon" />
      <SwapText>{link.label}</SwapText>
      <img src="/assets/fqp-arrow.png" alt="" width="50" height="44" className="so-fqp-arrow" />
    </BloomSurface>
  </BloomButton>
);

export const FormulationSection = () => (
  <section className="so-fqp" data-testid="formulation-section" aria-labelledby="fqp-title">
    <header className="so-fqp-head">
      <h2 id="fqp-title" className="so-fqp-title" data-testid="fqp-title">
        FORMULATION, QUALITY &amp; PACKAGING
      </h2>
      <p className="so-fqp-sub">The Details Behind A Successful Product Launch</p>
    </header>
    <p className="so-fqp-big" data-testid="fqp-highlight-heading">
      The Details Behind A <br className="so-br" />
      <span className="so-fqp-hl">
        Successful Product Launch
        <img src="/assets/highlight-wide.png" alt="" aria-hidden="true" className="so-fqp-hl-mark" />
      </span>
    </p>
    <div className="so-fqp-copy" data-testid="fqp-description">
      <p>
        We Encourage Brands To Consider Formulation, Packaging And Product Quality Together. Ingredient Selection
        Affects Texture And Product Positioning. Packaging Influences Ease Of Use, Presentation And Compatibility.
        Sampling, Testing And Documentation Help Turn An Initial Concept Into A Clearer Manufacturing Brief.
      </p>
      <p>
        Explore Our Formulation-Development Approach, Manufacturing Environment And Quality Practices To Understand
        How Each Part Contributes To A Commercial Cosmetic Project.
      </p>
    </div>
    <nav className="so-fqp-links" aria-label="Formulation, quality and packaging pages">
      {LINKS.map((l) => (
        <LinkButton key={l.id} link={l} />
      ))}
    </nav>
  </section>
);
