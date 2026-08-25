import { ArticleCard } from "./ArticleCard";

type Article = {
  category: string;
  title: string;
  excerpt: string;
  readingTime: string;
  accent?: string;
  href?: string;
};

export function ArticleGrid({ articles }: Readonly<{ articles: Article[] }>) {
  return (
    <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => <ArticleCard key={article.title} {...article} />)}
    </div>
  );
}
