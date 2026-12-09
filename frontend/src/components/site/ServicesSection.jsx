import { useEffect, useRef, useState } from "react";
import { CtaButton } from "./Hero";

const SERVICES = [
  {
    id: "private-label",
    title: ["Private Label", "Cosmetic", "Manufacturing"],
    text: "Choose A Product Direction And Customise Suitable Elements Such As Texture, Fragrance, Ingredient Preferences And Packaging, Subject To Formulation Feasibility.",
    image: "/assets/service-private-label.webp",
    alt: "Cosmetic bottles on an automated filling line",
  },
  {
    id: "third-party",
    title: ["Third Party &", "Contract", "Manufacturing"],
    text: "Discuss Commercial Production Of Cosmetics Under Your Brand Name, With Requirements Aligned To The Product Brief, Approved Samples, Packaging And Confirmed Order Quantity.",
    image: "/assets/service-third-party.webp",
    alt: "Production specialist reviewing a cosmetic bottle with a brand owner",
  },
  {
    id: "custom-formulation",
    title: ["Custom", "Formulation &", "Research Support"],
    text: "Explore Tailored Product Concepts With Discussions Around Ingredients, Desired Texture, Usage Experience, Pack Compatibility And Sampling Feedback.",
    image: "/assets/service-custom-formulation.webp",
    alt: "Cosmetic scientist pipetting a sample in a formulation lab",
  },
];

const canHover = () => window.matchMedia?.("(hover: hover)").matches;

const ServiceCard = ({ service }) => {
  const cardRef = useRef(null);
  const bodyRef = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    const body = bodyRef.current;
    if (!card || !body || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(() => {
      card.style.setProperty("--reveal", `${body.offsetHeight}px`);
    });
    ro.observe(body);
    return () => ro.disconnect();
  }, []);

  const toggle = () => {
    if (!canHover()) setOpen((v) => !v);
  };

  return (
    <article
      ref={cardRef}
      className={`so-service ${open ? "is-open" : ""}`}
      tabIndex={0}
      role="button"
      aria-expanded={open}
      aria-label={`${service.title.join(" ")}: show details`}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen((v) => !v);
        }
      }}
      data-testid={`service-card-${service.id}`}
    >
      <div ref={bodyRef} className="so-service-body">
        <h3 className="so-service-title">
          {service.title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h3>
        <p className="so-service-text">{service.text}</p>
      </div>
      <img className="so-service-img" src={service.image} alt={service.alt} width="560" height="700" loading="lazy" />
    </article>
  );
};

export const ServicesSection = () => (
  <section className="so-services" data-testid="services-section" aria-labelledby="services-title">
    <div className="so-services-head">
      <h2 id="services-title" className="so-services-title" data-testid="services-title">
        OUR MANUFACTURING SERVICES
      </h2>
      <p className="so-services-sub" data-testid="services-subtitle">
        Flexible Manufacturing Services For Different Brand Needs
      </p>
    </div>
    <div className="so-services-grid">
      {SERVICES.map((s) => (
        <ServiceCard key={s.id} service={s} />
      ))}
    </div>
    <div className="so-services-cta">
      <CtaButton label="Explore Custom Formulation & R&D" href="#custom-formulation" testId="services-explore-btn" />
    </div>
  </section>
);
