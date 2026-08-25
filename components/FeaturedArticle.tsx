import Link from "next/link";

type FeaturedArticleProps = {
  category: string;
  title: string;
  excerpt: string;
  href?: string;
};

export function FeaturedArticle({ category, title, excerpt, href = "#article" }: FeaturedArticleProps) {
  return (
    <article className="grid overflow-hidden border border-white/15 bg-white/[0.035] md:grid-cols-[1.05fr_1fr]">
      <div className="min-h-64 bg-[radial-gradient(circle_at_60%_42%,rgba(102,227,255,0.4),transparent_14%),radial-gradient(circle_at_45%_55%,rgba(132,93,255,0.35),transparent_28%),linear-gradient(135deg,#111a2a,#090b11_65%)]" aria-hidden="true">
        <div className="m-8 h-[calc(100%-4rem)] border border-cyan-200/20 bg-[linear-gradient(120deg,transparent_48%,rgba(102,227,255,0.24)_49%,transparent_51%)]" />
      </div>
      <div className="flex flex-col justify-center p-7 sm:p-10">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-300">{category} / Featured</p>
        <h3 className="mt-4 text-3xl leading-tight text-white sm:text-4xl">{title}</h3>
        <p className="mt-5 max-w-lg text-base leading-7 text-slate-400">{excerpt}</p>
        <Link href={href} className="mt-7 text-xs uppercase tracking-[0.18em] text-white underline decoration-cyan-300 underline-offset-8">Read the analysis</Link>
      </div>
    </article>
  );
}
