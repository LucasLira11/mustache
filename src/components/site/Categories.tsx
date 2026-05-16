import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/products";

const featured = [
  { name: "Jaquetas", count: "48 peças", accent: true },
  { name: "Vintage", count: "120 peças" },
  { name: "Streetwear", count: "76 peças" },
  { name: "Oversized", count: "54 peças" },
];

export function Categories() {
  return (
    <section id="categorias" className="relative bg-bone py-24 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-moss">— Navegue por</p>
            <h2 className="mt-3 font-display text-5xl lg:text-7xl font-light tracking-[-0.03em] text-forest">
              Categorias
            </h2>
          </div>
          <p className="hidden lg:block max-w-xs text-sm text-muted-foreground">
            Sete universos. Centenas de garimpos. Encontre o que combina com sua história.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((c, i) => (
            <motion.a
              key={c.name}
              href="#"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className={`group relative aspect-[3/4] overflow-hidden rounded-3xl p-7 flex flex-col justify-between ${
                c.accent ? "bg-forest text-bone" : "bg-secondary text-forest"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="text-[11px] uppercase tracking-[0.25em] opacity-70">{c.count}</span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
              </div>
              <div>
                <h3 className="font-display text-4xl lg:text-5xl font-light tracking-[-0.02em]">{c.name}</h3>
                <div className={`mt-4 h-px w-12 ${c.accent ? "bg-sage" : "bg-forest"} transition-all duration-500 group-hover:w-24`} />
              </div>
              {c.accent && (
                <div className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 rounded-full bg-moss/30 blur-3xl" />
              )}
            </motion.a>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <a
              key={c}
              href="#"
              className="rounded-full border border-forest/15 bg-card px-5 py-2.5 text-[12px] uppercase tracking-[0.18em] text-forest transition hover:bg-forest hover:text-bone hover:border-forest"
            >
              {c}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
