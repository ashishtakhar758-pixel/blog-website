import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "./Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="pointer-events-none absolute right-[-8rem] top-[-8rem] h-[32rem] w-[32rem] rounded-full bg-blue-500/10 blur-3xl" />
      <Container>
        <div className="grid min-h-[calc(100vh-5rem)] items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.34em] text-cyan-300">NEURALHOOD / 001</p>
            <h1 className="text-5xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">The future is being trained.</h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">Explore the latest breakthroughs, research, tools, models and ideas shaping artificial intelligence.</p>
            <div className="mt-10 flex flex-wrap gap-4"><Link href="#latest" className="inline-flex items-center gap-2 bg-cyan-300 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-950 transition hover:bg-white">Explore Articles <ArrowUpRight size={15} /></Link><Link href="#tools" className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:border-cyan-300 hover:text-cyan-200">Explore AI Tools <ArrowUpRight size={15} /></Link></div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[34rem]" aria-label="Abstract visualization of connected artificial intelligence systems" role="img"><div className="absolute inset-[12%] rounded-full border border-cyan-200/20 bg-[radial-gradient(circle_at_50%_50%,rgba(102,227,255,0.45),rgba(85,64,180,0.2)_17%,transparent_48%)] shadow-[0_0_80px_rgba(102,227,255,0.15)]" /><div className="absolute inset-[25%] rounded-full border border-violet-300/30" /><div className="absolute inset-[38%] rounded-full border border-cyan-200/40 bg-cyan-200/10 shadow-[0_0_45px_rgba(102,227,255,0.35)]" /><div className="absolute inset-0 rounded-full border border-white/10 [transform:rotate(32deg)_scaleY(0.38)]" /><div className="absolute inset-0 rounded-full border border-white/10 [transform:rotate(-32deg)_scaleY(0.38)]" /><span className="absolute left-[14%] top-[22%] h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_18px_#66e3ff]" /><span className="absolute bottom-[20%] right-[15%] h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_18px_#a58bff]" /></div>
        </div>
      </Container>
    </section>
  );
}