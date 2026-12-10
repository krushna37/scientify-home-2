import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const FAQS = [
  {
    q: "What Is the Minimum Order Quantity (MOQ) for Manufacturing?",
    a: "Our minimum order quantity (MOQ) typically ranges from 1,200 to 2,000 units per product, depending on the product category, formulation, packaging and manufacturing requirements. Connect with our team to discuss the most suitable order quantity for your brand.",
  },
  {
    q: "Can I Start With a Single Product?",
    a: "Yes. You can start with a single product or develop a complete product range, subject to manufacturing feasibility and minimum order requirements. You can also explore additional products as your brand grows.",
  },
  {
    q: "Can I Develop My Own Custom Formulation?",
    a: "Yes. You can explore existing formulations, request modifications or discuss developing a customised formulation based on your product concept, preferred ingredients, texture, fragrance and brand positioning, subject to technical feasibility.",
  },
  {
    q: "Can I Get Product Samples Before Placing a Bulk Order?",
    a: "Product sampling can be arranged based on your requirements. This allows you to evaluate the formulation, texture, fragrance and overall product experience before proceeding with commercial manufacturing.",
  },
  {
    q: "How Long Does It Take to Develop Product Samples?",
    a: "Product sampling typically takes around 10 to 12 days, depending on your specific requirements, formulation complexity, ingredient preferences and product specifications.",
  },
  {
    q: "Do You Provide Packaging, Labelling and Branding Support?",
    a: "We can assist you in exploring suitable packaging formats, containers, labelling options that align with your brand identity, target audience and commercial requirements.",
  },
  {
    q: "Will My Custom Formulation and Product Concept Remain Confidential?",
    a: "We understand the importance of protecting your product concepts, formulation details and business information. Confidentiality requirements and non-disclosure agreements (NDAs) can be discussed before initiating commercial production.",
  },
  {
    q: "How Long Does It Take to Manufacture My Products?",
    a: "After design approval, Approx time will be 35 to 45 days for ready to dispatch for commercial production.",
  },
];

const FaqItem = ({ item, index, open, onToggle }) => {
  const id = `faq-${index + 1}`;
  return (
    <div className={`so-faq-item ${open ? "is-open" : ""}`} data-testid={`faq-item-${index + 1}`}>
      <h3 className="so-faq-q-wrap">
        <button
          type="button"
          className="so-faq-q"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={onToggle}
          data-testid={`faq-question-${index + 1}`}
        >
          <span>{item.q}</span>
          <span className="so-faq-toggle" aria-hidden="true">
            {open ? <Minus size={18} strokeWidth={1.75} /> : <Plus size={18} strokeWidth={1.75} />}
          </span>
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} className="so-faq-panel" inert={open ? undefined : ""}>
        <div className="so-faq-panel-inner">
          <div className="so-faq-a-row">
            <p className="so-faq-a" data-testid={`faq-answer-${index + 1}`}>{item.a}</p>
            <span className="so-faq-badge" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const FaqSection = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="so-faq" data-testid="faq-section" aria-labelledby="faq-title">
      <h2 id="faq-title" className="so-faq-title" data-testid="faq-title">
        FREQUENTLY ASKED QUESTIONS
      </h2>
      <div className="so-faq-grid">
        <img src="/assets/faq-illustration.webp" alt="Illustration of a person thinking beside lab glassware" className="so-faq-art" width="553" height="434" loading="lazy" />
        <div className="so-faq-list">
          {FAQS.map((item, i) => (
            <FaqItem key={item.q} item={item} index={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  );
};
