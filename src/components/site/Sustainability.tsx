import { motion } from "motion/react";
import editorial1 from "@/assets/editorial1.jpg";
import editorial2 from "@/assets/editorial2.jpg";

export function Sustainability() {
  return (
    <section id="sustentabilidade" className="relative overflow-hidden bg-forest text-bone py-24 lg:py-36">
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-moss/30 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-sage/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-[3/4] overflow-hidden rounded-2xl mt-12"
          >
            <img src={editorial1} alt="Editorial vintage" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.15 }}
            className="aspect-[3/4] overflow-hidden rounded-2xl"
          >
            <img src={editorial2} alt="Editorial streetwear" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover" />
          </motion.div>
        </div>

        <div className="lg:col-span-7 lg:pl-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-sage">— Manifesto</p>
          <h2 className="mt-4 font-display text-5xl lg:text-7xl font-light tracking-[-0.03em] leading-[1]">
            Moda circular,<br />
            <em className="italic text-sage">memória</em> sem fim.
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-bone/80">
            Cada peça do Mustache foi escolhida à mão, higienizada com cuidado e fotografada como merece. Acreditamos que a roupa não termina quando você decide passá-la adiante — ela só está mudando de capítulo.
          </p>

          <div className="mt-14 grid grid-cols-3 gap-4 lg:gap-8 border-t border-bone/15 pt-10">
            {[
              { n: "12.4k", l: "Peças circulando" },
              { n: "98%", l: "Material recuperado" },
              { n: "5 anos", l: "Garimpando histórias" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="font-display text-4xl lg:text-5xl font-light tracking-tight text-sage">{s.n}</p>
                <p className="mt-2 text-[12px] uppercase tracking-[0.2em] text-bone/60">{s.l}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
