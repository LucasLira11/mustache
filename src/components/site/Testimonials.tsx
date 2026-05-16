import { motion } from "motion/react";

const items = [
  { q: "Comprei uma jaqueta que parecia ter sido feita pra mim. Veio impecável.", a: "Marina S.", t: "São Paulo" },
  { q: "Atendimento absurdo. Embalagem que parece de boutique. Sou fã.", a: "Pedro R.", t: "Rio de Janeiro" },
  { q: "Achei peças únicas que não veria em loja nenhuma. Vício novo.", a: "Lia M.", t: "Belo Horizonte" },
];

export function Testimonials() {
  return (
    <section className="relative bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-moss">— Comunidade</p>
            <h2 className="mt-3 font-display text-5xl lg:text-6xl font-light tracking-[-0.03em] text-forest">
              Quem veste, conta.
            </h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {items.map((it, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="relative rounded-3xl bg-card p-8 shadow-card border border-forest/5"
            >
              <span className="font-display text-6xl leading-none text-sage">"</span>
              <blockquote className="-mt-4 font-display text-2xl lg:text-[26px] leading-snug text-forest tracking-[-0.01em]">
                {it.q}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-forest/10 pt-5">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-forest text-bone text-sm font-medium">
                  {it.a[0]}
                </div>
                <div>
                  <p className="text-sm font-medium text-forest">{it.a}</p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{it.t}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
