import { Heart, Plus } from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "@/lib/products";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
        <img
          src={product.image}
          alt={product.name}
          width={1024}
          height={1280}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {product.tag && (
          <span className="absolute left-3 top-3 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-forest">
            {product.tag}
          </span>
        )}

        <button
          aria-label="Favoritar"
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full glass text-forest opacity-0 transition-all duration-500 hover:bg-forest hover:text-bone group-hover:opacity-100"
        >
          <Heart className="h-4 w-4" />
        </button>

        <button
          aria-label="Adicionar à sacola"
          className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between rounded-full bg-forest px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] text-bone opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-graphite"
        >
          Adicionar
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{product.brand}</p>
          <h3 className="mt-0.5 text-sm font-medium text-forest leading-snug">{product.name}</h3>
        </div>
        <div className="text-right shrink-0">
          {product.oldPrice && (
            <p className="text-[11px] text-muted-foreground line-through">R$ {product.oldPrice}</p>
          )}
          <p className="text-sm font-semibold text-forest">R$ {product.price}</p>
        </div>
      </div>
    </motion.article>
  );
}
