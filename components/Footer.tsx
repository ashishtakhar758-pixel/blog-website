import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <Container>
        <div id="about" className="flex min-h-16 flex-col items-start justify-between gap-3 py-5 text-xs uppercase tracking-[0.16em] text-slate-500 sm:flex-row sm:items-center">
          <span>NEURALHOOD</span>
          <span>The intelligence behind tomorrow.</span>
        </div>
      </Container>
    </footer>
  );
}
