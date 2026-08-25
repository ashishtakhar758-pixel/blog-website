import { Container } from "../../components/Container";
import { SectionHeading } from "../../components/SectionHeading";
import { tools } from "../../data/tools";

export default function ToolsPage() {
  return <section className="py-20 sm:py-28"><Container><SectionHeading eyebrow="The toolkit / 006" title="Tools worth knowing." description="A considered field guide to the products turning AI capability into everyday leverage." /><div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">{tools.map((tool) => <article key={tool.name} className="border-t border-white/15 pt-5"><div className="flex items-start justify-between gap-4"><p className="text-xs uppercase tracking-[0.18em] text-cyan-300">{tool.category}</p><span className="text-xs text-slate-500">{tool.pricing}</span></div><h2 className="mt-5 text-2xl text-white">{tool.name}</h2><p className="mt-3 min-h-14 text-sm leading-6 text-slate-400">{tool.description}</p><div className="mt-6 flex flex-wrap gap-2">{tool.tags.map((tag) => <span key={tag} className="border border-white/15 px-2 py-1 text-[11px] text-slate-500">{tag}</span>)}</div></article>)}</div></Container></section>;
}