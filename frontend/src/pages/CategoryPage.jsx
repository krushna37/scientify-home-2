import { useParams } from "react-router-dom";
import { PRODUCT_CATEGORIES } from "@/components/site/productCategories";
import { CategoryHero } from "@/components/site/CategoryHero";
import { CategoryFeatures } from "@/components/site/CategoryFeatures";
import { CategoryStory } from "@/components/site/CategoryStory";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SkincareSubcategories } from "@/components/site/SkincareSubcategories";

export default function CategoryPage() {
  const { slug } = useParams();
  const cat = PRODUCT_CATEGORIES.find((c) => c.slug === slug);

  if (!cat) {
    return (
      <div className="so-page so-quote-page" data-testid="category-page">
        <main className="so-quote-main">
          <h1 className="so-quote-title">Category Not Found</h1>
        </main>
      </div>
    );
  }

  return (
    <div className="so-page so-catpage" data-testid="category-page">
      <main>
        <CategoryHero name={cat.heroName} slug={cat.slug} />
        <CategoryFeatures />
        <CategoryStory name={cat.heroName} slug={cat.slug} />
        {cat.slug === "skincare" && <SkincareSubcategories />}
      </main>
      <SiteFooter />
    </div>
  );
}
