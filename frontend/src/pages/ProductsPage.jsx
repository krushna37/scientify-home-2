import { ProductsHero } from "@/components/site/ProductsHero";
import { ProductCategoriesGrid } from "@/components/site/ProductCategoriesGrid";

export default function ProductsPage() {
  return (
    <div className="so-page" data-testid="products-page">
      <main>
        <ProductsHero />
        <ProductCategoriesGrid />
      </main>
    </div>
  );
}
