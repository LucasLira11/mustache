import { motion } from "motion/react";
import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/products";
import { ArrowRight } from "lucide-react";

export function ProductRow({
  id,
  eyebrow,
  title,
  italic,
  description,
  products,
  cta = "Ver todos",
}: {
  id?: string;
  eyebrow: string;
  title: string;
  italic?: string;
  description?: string;
  products: Product[];
  cta?: string;
}) {
  return (
    <section id={id} className="relative bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-moss">— {eyebrow}</p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-3 font-display text-5xl lg:text-7xl font-light tracking-[-0.03em] text-forest leading-[0.95]"
            >
              {title}{" "}
              {italic && <em className="italic text-moss">{italic}</em>}
            </motion.h2>
            {description && (
              <p className="mt-4 max-w-xl text-base text-muted-foreground">{description}</p>
            )}
          </div>
          <a href="#" className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-forest border-b border-forest/30 pb-1 hover:border-forest transition self-start lg:self-end">
            {cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
