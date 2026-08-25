import { Container } from "../components/Container";
import { ArticleGrid } from "../components/ArticleGrid";
import { FeaturedArticle } from "../components/FeaturedArticle";
import { Hero } from "../components/Hero";
import { Newsletter } from "../components/Newsletter";
import { SectionHeading } from "../components/SectionHeading";

const latestArticles = [
  { category: "AI Agents", title: "The New Interface Is Not an Interface", excerpt: "Why autonomous systems are changing how we think about software.", readingTime: "6 min read", accent: "#66e3ff" },
  { category: "Research", title: "Small Models, Serious Ambition", excerpt: "The quiet race to make intelligence more efficient and accessible.", readingTime: "8 min read", accent: "#a58bff" },
  { category: "AI Tools", title: "Inside the Modern Model Stack", excerpt: "A field guide to the layers powering the next generation of products.", readingTime: "5 min read", accent: "#8de59f" },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <section id="article" className="py-20 sm:py-28"><Container><SectionHeading eyebrow="01 / The lead" title="The systems behind the signal" /><div className="mt-10"><FeaturedArticle category="AI Systems" title="The age of useful intelligence has arrived" excerpt="From foundation models to agentic workflows, the most important shift in AI is happening beneath the surface. We map the ideas worth watching." /></div></Container></section>
      <section id="latest" className="border-t border-white/10 py-20 sm:py-28"><Container><SectionHeading eyebrow="02 / Dispatches" title="Latest thinking" /><div className="mt-10"><ArticleGrid articles={latestArticles} /></div></Container></section>
      <section id="tools" className="border-t border-white/10 py-20 sm:py-28"><Container><SectionHeading eyebrow="03 / Curated" title="Trending now" description="A short list of the ideas gathering momentum across the AI landscape." /><div className="mt-10 grid gap-4 md:grid-cols-3"><div className="border border-white/15 p-6"><span className="text-xs text-cyan-300">01</span><p className="mt-10 text-xl text-white">Reasoning as a product layer</p></div><div className="border border-white/15 p-6"><span className="text-xs text-violet-300">02</span><p className="mt-10 text-xl text-white">Open models find their edge</p></div><div className="border border-white/15 p-6"><span className="text-xs text-emerald-300">03</span><p className="mt-10 text-xl text-white">The agentic operating system</p></div></div></Container></section>
      <Newsletter />
    </>
  );
}
