"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Container } from "../../components/Container";
import { articles } from "../../data/articles";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if (event.key === "/" && document.activeElement?.tagName !== "INPUT") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  const results = useMemo(() => articles.filter((article) => `${article.title} ${article.excerpt} ${article.category} ${article.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase())), [query]);

  return <section className="py-20 sm:py-28"><Container><p className="text-xs uppercase tracking-[0.24em] text-cyan-300">Find a signal</p><div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end"><h1 className="text-5xl font-semibold uppercase leading-none text-white sm:text-7xl">Search the archive.</h1><span className="text-xs uppercase tracking-[0.14em] text-slate-500">Press / to focus</span></div><div className="relative mt-12 max-w-3xl"><Search className="absolute left-4 top-4 text-slate-500" size={20} /><label htmlFor="site-search" className="sr-only">Search articles by title, topic, or tag</label><input ref={inputRef} id="site-search" value={query} onChange={(event) => setQuery(event.target.value)} autoComplete="off" placeholder="Try agents, reasoning, or models" className="w-full border border-white/20 bg-white/[0.04] py-4 pl-12 pr-4 text-base text-white outline-none transition focus:border-cyan-300/70" /></div><p className="mt-6 text-sm text-slate-500">{query ? `${results.length} ${results.length === 1 ? "result" : "results"}` : "Search by title, excerpt, category, or tag."}</p><div className="mt-10 max-w-3xl">{results.length > 0 ? <div className="divide-y divide-white/10 border-y border-white/10">{results.map((article) => <Link key={article.id} href={`/blog/${article.slug}`} className="group block py-7"><div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-cyan-300"><span>{article.category}</span><span className="text-slate-600">/</span><span className="text-slate-500">{article.readingTime}</span></div><h2 className="mt-3 text-2xl text-white transition group-hover:text-cyan-200">{article.title}</h2><p className="mt-2 text-sm leading-6 text-slate-400">{article.excerpt}</p></Link>)}</div> : <div className="border border-dashed border-white/20 p-10 text-center"><p className="text-lg text-white">No stories found.</p><p className="mt-2 text-sm text-slate-500">Try a broader term or browse the archive.</p><Link href="/blog" className="mt-6 inline-block text-xs uppercase tracking-[0.16em] text-cyan-300 underline underline-offset-4">Browse articles</Link></div>}</div></Container></section>;
}