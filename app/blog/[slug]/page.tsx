import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "../../../components/ArticleCard";
import { Container } from "../../../components/Container";
import { Newsletter } from "../../../components/Newsletter";
import { getArticleBySlug, articles } from "../../../data/articles";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  return article ? { title: `${article.title} | NEURALHOOD`, description: article.excerpt } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  const related = articles.filter((item) => item.category === article.category && item.id !== article.id).slice(0, 3);

  return <><article><Container><div className="mx-auto max-w-3xl py-16 sm:py-24"><Link href="/blog" className="text-xs uppercase tracking-[0.18em] text-slate-500 hover:text-cyan-200">Blog / Archive / {article.category}</Link><p className="mt-16 text-xs uppercase tracking-[0.24em] text-cyan-300">{article.category}</p><h1 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-6xl">{article.title}</h1><p className="mt-7 text-xl leading-8 text-slate-400">{article.excerpt}</p><div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-y border-white/10 py-4 text-xs uppercase tracking-[0.14em] text-slate-500"><span>By {article.author}</span><span>{article.date}</span><span>{article.readingTime}</span></div><div className="mt-12 space-y-7 text-lg leading-8 text-slate-300">{article.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="mt-12 flex flex-wrap gap-2">{article.tags.map((tag) => <span key={tag} className="border border-white/15 px-3 py-1 text-xs text-slate-400">#{tag}</span>)}</div></div></Container></article>{related.length > 0 && <section className="border-t border-white/10 py-16 sm:py-24"><Container><h2 className="text-2xl text-white">More from {article.category}</h2><div className="mt-8 grid gap-8 md:grid-cols-3">{related.map((item) => <ArticleCard key={item.id} category={item.category} title={item.title} excerpt={item.excerpt} readingTime={item.readingTime} href={`/blog/${item.slug}`} />)}</div></Container></section>}<Newsletter /></>;
}