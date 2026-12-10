import { Link } from "react-router-dom";
import { MenuHeader } from "@/components/site/MenuHeader";

export default function QuotationPage() {
  return (
    <div className="so-page so-quote-page" data-testid="quotation-page">
      <MenuHeader />
      <main className="so-quote-main">
        <h1 className="so-quote-title" data-testid="quotation-title">Request A Quotation</h1>
        <p className="so-quote-text">This page will be designed next.</p>
        <Link to="/products" className="so-quote-back" data-testid="quotation-back-link">
          Back To Products
        </Link>
      </main>
    </div>
  );
}
