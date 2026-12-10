import { CtaButton } from "./Hero";

const MAPS_URL =
  "https://www.google.com/maps/place/Scientify+Orgichem+Pvt.+Ltd./@23.0161461,72.538068,17z/data=!3m1!4b1!4m6!3m5!1s0x395e851582cd4e7b:0x774fdbe4a1233c8a!8m2!3d23.0161461!4d72.538068!16s%2Fg%2F11jp_tcr2l?entry=ttu";

const QUICK_LINKS = ["Home", "About Us", "Products", "Manufacturing", "Contact Us"];
const CATEGORY_LINKS = ["Skin Care", "Hair Care", "Body Care", "Personal Care", "Custom Formulations"];
const SOCIALS = [
  { id: "instagram", label: "Instagram" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "facebook", label: "Facebook" },
  { id: "youtube", label: "YouTube" },
];

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const preventNav = (e) => e.preventDefault();

const LinkColumn = ({ title, links, testId }) => (
  <nav className="so-foot-col" aria-label={title} data-testid={testId}>
    <h3 className="so-foot-h">{title}</h3>
    <ul className="so-foot-links">
      {links.map((l) => (
        <li key={l}>
          <a href={`#${slug(l)}`} onClick={preventNav} data-testid={`footer-link-${slug(l)}`}>
            {l}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

const CtaBlock = () => (
  <div className="so-cta-sec" data-testid="final-cta-section">
    <img src="/assets/cta-products.webp" alt="Green cosmetic bottles and a cream jar on a stone tray" width="560" height="491" className="so-cta-img" loading="lazy" />
    <div className="so-cta-copy">
      <h2 className="so-cta-title" data-testid="final-cta-title">
        Ready To Develop Your Cosmetic <br className="so-br" />
        Product Range?
      </h2>
      <p className="so-cta-text">
        Tell Us What You Want To Manufacture. Our Team Can Review Your Product Requirements And Guide The Next
        Discussion About Formulation, Samples, Packaging And Commercial Production.
      </p>
      <div className="so-cta-actions">
        <CtaButton label="Request A Quotation" href="#request-quotation" testId="final-cta-quote-btn" />
        <CtaButton label="Contact Us" href="#contact" variant="outline" testId="final-cta-contact-btn" />
      </div>
    </div>
  </div>
);

const FooterCurve = () => (
  <div className="so-foot-curve" aria-hidden="true">
    <svg viewBox="0 0 1920 150" preserveAspectRatio="none">
      <path d="M0 0C380 88 760 146 1010 148C1380 150 1690 110 1920 62L1920 150L0 150Z" fill="#1b4910" />
    </svg>
    <img src="/assets/footer-curve.png" alt="" className="so-foot-lime" />
  </div>
);

const Contact = () => (
  <div className="so-foot-col so-foot-contact" data-testid="footer-contact">
    <h3 className="so-foot-h">CONTACT INFORMATION</h3>
    <ul className="so-foot-contact-list">
      <li>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="so-foot-contact-item" data-testid="footer-address-link">
          <img src="/assets/contact-location.png" alt="" width="50" height="50" />
          <span>1018, Sun Avenue One Opp. Blue Bell School, Manekbag Ahmedabad, Gujarat - 380015</span>
        </a>
      </li>
      <li>
        <a href="mailto:Sales@Scientify.Co" className="so-foot-contact-item" data-testid="footer-email-link">
          <img src="/assets/contact-email.png" alt="" width="50" height="50" />
          <span>Sales@Scientify.Co</span>
        </a>
      </li>
      <li>
        <a href="tel:+918238706171" className="so-foot-contact-item" data-testid="footer-phone-link">
          <img src="/assets/contact-phone.png" alt="" width="50" height="50" />
          <span>+91 82387 06171</span>
        </a>
      </li>
    </ul>
  </div>
);

export const SiteFooter = () => (
  <>
    <CtaBlock />
    <footer className="so-footer" data-testid="site-footer">
      <FooterCurve />
      <div className="so-foot-body">
        <div className="so-foot-grid">
          <div className="so-foot-col so-foot-brand">
            <a href="/" className="so-logo so-logo-light" aria-label="Scientify Orgichem home" data-testid="footer-logo-link">
              <img src="/assets/logo-mark-white.png" alt="" className="so-logo-mark" width="97" height="97" />
              <span className="so-logo-divider" aria-hidden="true" />
              <span className="so-logo-text">
                <span className="so-logo-name">SCIENTIFY ORGICHEM PVT. LTD.</span>
                <span className="so-logo-tag">COSMETICS MANUFACTURER</span>
              </span>
            </a>
            <p className="so-foot-desc">
              A Trusted Cosmetic Manufacturing Partner Delivering High-Quality Formulations, Packaging And End-To-End
              Production Support.
            </p>
            <ul className="so-foot-social">
              {SOCIALS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} onClick={preventNav} aria-label={s.label} data-testid={`footer-social-${s.id}`}>
                    <img src={`/assets/social-${s.id}.png`} alt="" width="55" height="55" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <LinkColumn title="QUICK LINKS" links={QUICK_LINKS} testId="footer-quick-links" />
          <LinkColumn title="PRODUCT CATEGORIES" links={CATEGORY_LINKS} testId="footer-category-links" />
          <Contact />
        </div>
        <div className="so-foot-bottom">
          <p className="so-foot-copy" data-testid="footer-copyright">
            © 2026{" "}
            <a href="https://www.morikxainfotech.com/" target="_blank" rel="noopener noreferrer" data-testid="footer-morikxa-link">
              Morikxa Infotech
            </a>
            . All Rights Reserved.
          </p>
          <div className="so-foot-legal">
            <a href="#privacy-policy" onClick={preventNav} data-testid="footer-privacy-link">Privacy Policy</a>
            <a href="#terms-conditions" onClick={preventNav} data-testid="footer-terms-link">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  </>
);
