import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import hero from "@/assets/hero2.png";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-forest text-bone">
      {/* image */}
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="Look streetwear vintage Mustache Brechó"
          width={1536}
          height={1920}
          className="h-full w-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/85 via-forest/30 to-forest/95" />
        <div className="absolute inset-0 gradient-glow opacity-60" />
      </div>

      {/* marquee top */}
      <div className="relative z-10 pt-20 lg:pt-24 overflow-hidden border-b border-bone/10">
        <div className="flex whitespace-nowrap py-3 text-[11px] uppercase tracking-[0.3em] text-bone/70 marquee">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex shrink-0 items-center gap-10 pr-10">
              {[
                "Frete grátis acima de R$299",
                "Peças únicas garimpadas no mundo",
                "Moda circular desde 2019",
                "Novo drop toda quinta",
                "Autenticidade garantida",
              ].map((t, i) => (
                <span key={i} className="flex items-center gap-10">
                  <span>{t}</span><span className="text-sage">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-7rem)] max-w-[1400px] flex-col justify-end px-6 pb-16 lg:px-10 lg:pb-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-sage">
              <span className="h-1.5 w-1.5 rounded-full bg-sage animate-pulse" /> Drop 014 — Outono Vintage
            </span>
            <h1 className="mt-6 font-display text-[clamp(3rem,9vw,8.5rem)] font-light leading-[0.92] tracking-[-0.04em] text-balance">
              Mais que estilo,
              <br />
              <em className="font-normal italic text-sage">histórias</em>
              <span className="text-bone"> que continuam.</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="lg:col-span-4 lg:pb-3"
          >
            <p className="max-w-sm text-base leading-relaxed text-bone/80">
              Garimpos selecionados à mão. Vintage premium, streetwear oversized e peças que carregam memória.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#unicas"
                className="group inline-flex items-center gap-3 rounded-full bg-bone px-6 py-3.5 text-[13px] uppercase tracking-[0.2em] text-forest transition-all hover:bg-sage hover:pl-7"
              >
                Explorar drop
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
              <a
                href="#sustentabilidade"
                className="inline-flex items-center gap-2 rounded-full border border-bone/30 px-6 py-3.5 text-[13px] uppercase tracking-[0.2em] text-bone/90 hover:border-sage hover:text-sage transition"
              >
                Manifesto
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* corner stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 rotate-90 origin-right text-[10px] uppercase tracking-[0.4em] text-bone/50 lg:block"
      >
        Est. 2022 — Belo Horizonte · made by mustache
      </motion.div>
    </section>
  );
}
