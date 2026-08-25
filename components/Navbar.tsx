import Link from "next/link";
import { Search } from "lucide-react";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080a0f]/85 backdrop-blur-xl">
      <Container>
        <nav className="flex h-20 items-center justify-between" aria-label="Primary navigation">
          <Link href="/" className="text-sm font-semibold tracking-[0.28em] text-white">
            NEURALHOOD
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <Link href="/blog" className="text-xs uppercase tracking-[0.16em] text-slate-400 transition hover:text-white">Articles</Link>
            <Link href="/tools" className="text-xs uppercase tracking-[0.16em] text-slate-400 transition hover:text-white">AI Tools</Link>
            <Link href="/models" className="text-xs uppercase tracking-[0.16em] text-slate-400 transition hover:text-white">Models</Link>
            <Link href="/categories" className="text-xs uppercase tracking-[0.16em] text-slate-400 transition hover:text-white">Topics</Link>
            <Link href="/about" className="text-xs uppercase tracking-[0.16em] text-slate-400 transition hover:text-white">About</Link>
            <Link href="/search" className="text-slate-400 transition hover:text-cyan-200" aria-label="Search articles" title="Search articles"><Search size={17} /></Link>
            <ThemeToggle />
          </div>
          <div className="flex items-center gap-3 md:hidden"><ThemeToggle /><MobileMenu /></div>
        </nav>
      </Container>
    </header>
  );
}
