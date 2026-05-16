import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-forest text-bone">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 border-b border-bone/10 pb-14">
          <div className="max-w-md">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Mustache" width={36} height={36} className="h-9 w-auto invert" style={{ filter: "brightness(0) invert(1)" }} />
              <span className="font-display text-2xl">Mustache<span className="text-sage">.</span></span>
            </div>
            <p className="mt-4 font-display text-3xl lg:text-4xl leading-tight tracking-[-0.02em]">
              Mais que estilo,<br />
              <em className="italic text-sage">são histórias.</em>
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-[12px] uppercase tracking-[0.2em]">
            {[
              { t: "Loja", l: ["Novidades", "Peças Únicas", "Categorias", "Garimpos"] },
              { t: "Marca", l: ["Manifesto", "Sustentabilidade", "Imprensa", "Contato"] },
              { t: "Ajuda", l: ["Trocas", "Frete", "Tamanhos", "FAQ"] },
              { t: "Social", l: ["Instagram"] },
            ].map((g) => (
              <div key={g.t}>
                <p className="text-sage mb-4">{g.t}</p>
                <ul className="space-y-2.5 text-bone/70 normal-case tracking-normal text-sm">
                  {g.l.map((i) => (
                    <li key={i}><a href="#" className="link-underline">{i}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.2em] text-bone/50">
          <p>© 2026 Mustache Brechó. Todos os garimpos reservados.</p>
          <p>Made by LUCAS LIRA · RJ</p>
        </div>
      </div>

      {/* giant brand mark */}
      <div className="overflow-hidden">
        <p className="font-display text-[18vw] leading-none text-bone/5 text-center tracking-[-0.04em] -mb-[3vw] select-none">
          mustache.
        </p>
      </div>
    </footer>
  );
}
