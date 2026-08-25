import Link from "next/link";

type ArticleCardProps = {
  category: string;
  title: string;
  excerpt: string;
  readingTime: string;
  accent?: string;
  href?: string;
};

export function ArticleCard({ category, title, excerpt, readingTime, accent = "#66e3ff", href = "#article" }: ArticleCardProps) {
  return (
    <article className="group border-t border-white/15 pt-5">
      <div className="mb-6 h-32 overflow-hidden border border-white/10 bg-white/[0.03]" style={{ background: `linear-gradient(135deg, ${accent}18, transparent 60%)` }}>
        <div className="h-full w-full opacity-50 transition duration-500 group-hover:scale-105" style={{ background: `radial-gradient(circle at 70% 30%, ${accent}55, transparent 28%), linear-gradient(115deg, transparent 48%, ${accent}22 49%, transparent 52%)` }} />
      </div>
      <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-cyan-300">
        <span>{category}</span><span className="text-slate-500">{readingTime}</span>
      </div>
      <h3 className="mt-3 text-xl leading-snug text-white transition group-hover:text-cyan-200">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-400">{excerpt}</p>
      <Link href={href} className="mt-5 inline-block text-xs uppercase tracking-[0.16em] text-slate-300 underline decoration-white/25 underline-offset-4 hover:text-white">Read story</Link>
    </article>
  );
}
