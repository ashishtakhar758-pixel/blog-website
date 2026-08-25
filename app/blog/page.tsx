"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ArticleGrid } from "../../components/ArticleGrid";
import { Container } from "../../components/Container";
import { FeaturedArticle } from "../../components/FeaturedArticle";
import { SectionHeading } from "../../components/SectionHeading";
import { articles } from "../../data/articles";
import { categories } from "../../data/categories";

export default function BlogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const featured = articles.find((article) => article.featured) ?? articles[0];
  const filteredArticles = useMemo(() => articles.filter((article) => {
    const searchable = `${article.title} ${article.excerpt} ${article.category} ${article.tags.join(" ")}`.toLowerCase();
    return (category === "All" || article.category === category) && searchable.includes(query.toLowerCase());
  }).filter((article) => article.id !== featured.id), [category, query, featured.id]);

  return (
    <>
      <section className="border-b border-white/10 py-20 sm:py-28"><Container><p className="mb-5 text-xs uppercase tracking-[0.28em] text-cyan-300">The archive / 2026</p><h1 className="max-w-4xl text-5xl font-semibold uppercase leading-none tracking-tight text-white sm:text-7xl">Ideas shaping intelligent systems.</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">Reporting, analysis, and practical thinking from the frontier of artificial intelligence.</p></Container></section>
      <section className="py-16 sm:py-24"><Container><SectionHeading eyebrow="01 / Editor's pick" title="The lead story" /><div className="mt-8"><FeaturedArticle category={featured.category} title={featured.title} excerpt={featured.excerpt} href={`/blog/${featured.slug}`} /></div></Container></section>
      <section className="border-t border-white/10 py-16 sm:py-24"><Container><div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><SectionHeading eyebrow="02 / All dispatches" title="Browse the archive" /><div className="relative w-full lg:max-w-xs"><Search className="absolute left-3 top-3.5 text-slate-500" size={17} /><label className="sr-only" htmlFor="article-search">Search articles</label><input id="article-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles" className="w-full border border-white/15 bg-white/[0.03] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-cyan-300/70" /></div></div><div className="mt-10 flex gap-2 overflow-x-auto pb-2"><button type="button" onClick={() => setCategory("All")} className={`shrink-0 border px-4 py-2 text-xs uppercase tracking-[0.14em] ${category === "All" ? "border-cyan-300 bg-cyan-300 text-slate-950" : "border-white/15 text-slate-400 hover:text-white"}`}>All</button>{categories.map((item) => <button type="button" key={item} onClick={() => setCategory(item)} className={`shrink-0 border px-4 py-2 text-xs uppercase tracking-[0.14em] ${category === item ? "border-cyan-300 bg-cyan-300 text-slate-950" : "border-white/15 text-slate-400 hover:text-white"}`}>{item}</button>)}</div><div className="mt-12">{filteredArticles.length > 0 ? <ArticleGrid articles={filteredArticles.map((article, index) => ({ ...article, accent: ["#66e3ff", "#a58bff", "#8de59f"][index % 3], href: `/blog/${article.slug}` }))} /> : <p className="border border-dashed border-white/15 p-10 text-center text-slate-400">No stories match your search.</p>}</div></Container></section>
    </>
  );
}