import { useState } from "react";

const CLIENTS = [
  {
    id: "new-entrepreneurs",
    alt: "New Entrepreneurs: Planning their first cosmetic brand. Get product, packaging and manufacturing support to launch with confidence.",
  },
  {
    id: "growing-brands",
    alt: "Growing Brands: Expanding their product range. Add new formulations, packaging and manufacturing support to fuel their growth.",
  },
  {
    id: "established-businesses",
    alt: "Established Businesses: Scaling their existing cosmetic range. Get advanced formulations, packaging upgrades and reliable manufacturing support.",
  },
  {
    id: "distributors",
    alt: "Distributors: Sourcing reliable cosmetic products. Get high-quality formulations, consistent manufacturing and ready-to-sell packaging.",
  },
];

export const ClientsSection = () => {
  const [active, setActive] = useState(0);
  const count = CLIENTS.length;
  const go = (dir) => setActive((a) => (a + dir + count) % count);

  return (
    <section className="so-clients" data-testid="clients-section" aria-labelledby="clients-title">
      <div className="so-clients-panel">
        <header className="so-clients-head">
          <h2 id="clients-title" className="so-clients-title" data-testid="clients-title">
            WHO WE WORK WITH
          </h2>
          <p className="so-clients-sub">For New Brands, Growing Businesses &amp; Established Buyers</p>
        </header>
        <div className="so-clients-body">
          <div className="so-clients-stage" aria-live="polite" data-testid="clients-stack">
            {CLIENTS.map((c, i) => {
              const slot = (i - active + count) % count;
              return (
                <img
                  key={c.id}
                  src={`/assets/clients/${c.id}.webp`}
                  alt={slot === 0 ? c.alt : ""}
                  aria-hidden={slot !== 0}
                  width="880"
                  height="593"
                  className={`so-clients-card slot-${slot}`}
                  data-testid={`client-card-${c.id}`}
                  data-active={slot === 0}
                />
              );
            })}
          </div>
          <div className="so-clients-controls">
            <button type="button" className="so-clients-arrow" onClick={() => go(-1)} aria-label="Previous audience" data-testid="clients-prev-btn">
              <img src="/assets/arrow-up-circle.png" alt="" width="86" height="86" />
            </button>
            <button type="button" className="so-clients-arrow" onClick={() => go(1)} aria-label="Next audience" data-testid="clients-next-btn">
              <img src="/assets/arrow-down-circle.png" alt="" width="86" height="86" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
