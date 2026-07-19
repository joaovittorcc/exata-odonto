import { SERVICES } from "../data/services";
import { useReveal } from "../hooks/useReveal";

export default function Services() {
  const revealRef = useReveal();

  return (
    <section id="servicos" className="bg-ink px-5 sm:px-8 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto">
        <div ref={revealRef} className="reveal max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-warmth">
            <span className="h-1 w-4 bg-warmth" aria-hidden="true" />
            Serviços
          </p>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl text-paper leading-tight">
            Tratamento completo, em um só lugar
          </h2>
        </div>

        <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <li
                key={service.title}
                className="group rounded-2xl border border-paper/10 bg-paper/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-exact/50 hover:bg-paper/[0.06]"
              >
                <span
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-paper/10 text-exact transition-colors group-hover:bg-exact group-hover:text-paper"
                  aria-hidden="true"
                >
                  <Icon size={24} strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 font-display font-semibold text-xl text-paper">
                  {service.title}
                </h3>
                <p className="mt-2 text-paper/65 leading-relaxed">
                  {service.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
