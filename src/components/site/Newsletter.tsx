import { ArrowRight } from "lucide-react";

export function Newsletter() {
  return (
    <section className="relative px-6 pb-16 lg:px-10 lg:pb-24">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-graphite text-bone px-8 py-16 lg:px-20 lg:py-24">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-moss/40 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-60 w-60 rounded-full bg-sage/20 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-sage">— Lista de garimpos</p>
            <h2 className="mt-4 font-display text-4xl lg:text-6xl font-light tracking-[-0.03em] leading-[1]">
              Receba o drop<br />
              <em className="italic text-sage">antes</em> de todo mundo.
            </h2>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full items-center gap-2 rounded-full glass-dark p-1.5 pl-6"
          >
            <input
              type="email"
              required
              placeholder="seu@email.com"
              className="flex-1 bg-transparent text-bone placeholder:text-bone/40 outline-none text-sm py-3"
            />
            <button
              type="submit"
              className="group flex items-center gap-2 rounded-full bg-sage px-5 py-3 text-[12px] uppercase tracking-[0.2em] text-forest transition hover:bg-bone"
            >
              Inscrever
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
