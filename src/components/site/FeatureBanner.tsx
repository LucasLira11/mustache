import { motion } from "motion/react";
import flatlay from "@/assets/flatlay.jpg";
import { ArrowUpRight } from "lucide-react";

export function FeatureBanner() {
  return (
    <section className="relative bg-bone px-6 pb-8 lg:px-10">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-graphite">
        <img
          src={flatlay}
          alt="Coleção vintage curada"
          loading="lazy"
          width={1536}
          height={1024}
          className="h-[60vh] min-h-[480px] w-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite/85 via-graphite/30 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute inset-0 flex flex-col justify-end p-8 lg:p-16 max-w-xl"
        >
          <span className="text-[11px] uppercase tracking-[0.3em] text-sage">Editorial 014</span>
          <h2 className="mt-4 font-display text-4xl lg:text-6xl font-light tracking-[-0.03em] text-bone">
            Working class<br /><em className="italic text-sage">tailoring</em>.
          </h2>
          <p className="mt-4 text-bone/75 max-w-md">
            Jeans com peso, camisetas com história, alfaiataria que sobreviveu três décadas. Garimpo de coleções premium reimaginadas.
          </p>
          <a href="#" className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-bone text-forest px-5 py-3 text-[12px] uppercase tracking-[0.2em] hover:bg-sage transition">
            Ver editorial <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
