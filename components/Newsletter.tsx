"use client";

export function Newsletter() {
  return (
    <section className="border-y border-white/10 bg-white/[0.025]">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-12">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-cyan-300">The signal / weekly</p>
          <h2 className="mt-3 text-3xl text-white">A clearer view of what comes next.</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">One concise dispatch on the ideas and systems moving artificial intelligence forward.</p>
        </div>
        <form className="flex w-full max-w-md flex-col gap-3 sm:flex-row" onSubmit={(event) => event.preventDefault()}>
          <label className="sr-only" htmlFor="email">Email address</label>
          <input id="email" type="email" required placeholder="you@example.com" className="min-w-0 flex-1 border border-white/15 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-cyan-300/70" />
          <button type="submit" className="border border-cyan-300 bg-cyan-300 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-950 transition hover:bg-white">Subscribe</button>
        </form>
      </div>
    </section>
  );
}
