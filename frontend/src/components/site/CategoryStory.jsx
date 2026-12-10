import { CATEGORY_STORIES } from "./categoryStories";

export const CategoryStory = ({ name, slug }) => (
  <section className="so-cstory" data-testid="category-story">
    <div className="so-cstory-block" aria-hidden="true" />
    <img
      src={`/assets/category-story/${slug}.webp`}
      alt={`${name} products`}
      className="so-cstory-img"
      width="850"
      height="560"
      data-testid="category-story-image"
    />
    <p className="so-cstory-text" data-testid="category-story-text">{CATEGORY_STORIES[slug]}</p>
  </section>
);
