import { HeartHandshake, BadgePercent, MapPin, MessageCircle } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

const ITEMS = [
  {
    icon: HeartHandshake,
    title: "Atendimento personalizado",
    text: "Clínica nova, agenda enxuta: sua consulta recebe atenção dedicada, sem diluir em volume.",
  },
  {
    icon: BadgePercent,
    title: "Convênio CASAG",
    text: "10% de desconto em clínica geral, restaurações, cirurgias, próteses, clareamento, limpeza e estética.",
  },
  {
    icon: MapPin,
    title: "Fácil de chegar",
    text: "No Conj. Morada Nova, Goiânia — com localização direta pelo Maps ou Waze.",
  },
  {
    icon: MessageCircle,
    title: "Agendamento direto",
    text: "Confirma o horário pelo WhatsApp, do jeito que a clínica já atende hoje.",
  },
];

export default function Differentials() {
  const revealRef = useReveal();

  return (
    <section id="diferenciais" className="px-5 sm:px-8 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto">
        <div ref={revealRef} className="reveal text-center max-w-2xl mx-auto">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-exact">
            <span className="h-1 w-4 bg-exact" aria-hidden="true" />
            Diferenciais
          </p>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
            Precisão no cuidado, do início ao fim
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-line bg-white p-6 text-center sm:text-left"
              >
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-exact/10 text-exact"
                  aria-hidden="true"
                >
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 font-display font-semibold text-lg text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink/65 leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
