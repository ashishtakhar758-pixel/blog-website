import Link from "next/link";
import { Container } from "../../components/Container";
import { SectionHeading } from "../../components/SectionHeading";
import { categories } from "../../data/categories";

export default function CategoriesPage() {
  return <section className="py-20 sm:py-28"><Container><SectionHeading eyebrow="The index / 010" title="Follow a signal." description="Explore the subjects we return to as artificial intelligence moves from research into the world." /><div className="mt-14 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category, index) => <Link href={`/blog?category=${encodeURIComponent(category)}`} key={category} className="group bg-[#080a0f] p-7 transition hover:bg-cyan-300 hover:text-slate-950"><span className="text-xs text-slate-500 group-hover:text-slate-700">{String(index + 1).padStart(2, "0")}</span><h2 className="mt-12 text-2xl text-white group-hover:text-slate-950">{category}</h2><p className="mt-3 text-sm text-slate-500 group-hover:text-slate-800">Read the latest dispatches</p></Link>)}</div></Container></section>;
}