import { useEffect, useState } from "react";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { directWhatsAppUrl } from "../utils/whatsapp";

// Linhas do grid de precisão: cada uma parte com um pequeno desvio de
// posição/rotação e se ajusta ao alinhamento exato quando a página carrega.
// `axis` define se é linha horizontal ou vertical; `pos` a posição no eixo
// cruzado; `offset`/`rotate` o desvio inicial; `delay` o atraso do ajuste.
const LINES = [
  { axis: "h", pos: "22%", offset: "18px", rotate: "-1deg", delay: 0, accent: false },
  { axis: "h", pos: "50%", offset: "-14px", rotate: "0.8deg", delay: 90, accent: false },
  { axis: "h", pos: "78%", offset: "12px", rotate: "-0.6deg", delay: 180, accent: false },
  { axis: "v", pos: "12%", offset: "16px", rotate: "1deg", delay: 60, accent: false },
  { axis: "v", pos: "50%", offset: "-10px", rotate: "-0.8deg", delay: 150, accent: false },
  { axis: "v", pos: "88%", offset: "14px", rotate: "0.6deg", delay: 240, accent: false },
];

// Marcas de alinhamento (cruzetas) nos pontos onde o grid se fecha —
// o instante em que a precisão "trava".
const MARKS = [
  { top: "22%", left: "12%", delay: 320, color: "exact" },
  { top: "78%", left: "88%", delay: 380, color: "warmth" },
];

function PrecisionGrid() {
  const [aligned, setAligned] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const id = setTimeout(() => setAligned(true), reduced ? 0 : 260);
    return () => clearTimeout(id);
  }, [reduced]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {LINES.map((line, i) => {
        const isH = line.axis === "h";
        return (
          <div
            key={i}
            className={`precision-line absolute bg-line ${aligned ? "is-aligned" : ""}`}
            style={{
              "--line-opacity": 0.7,
              ...(isH
                ? { left: 0, right: 0, top: line.pos, height: "1px" }
                : { top: 0, bottom: 0, left: line.pos, width: "1px" }),
              transform: aligned ? undefined : `translate(${isH ? "0," + line.offset : line.offset + ",0"}) rotate(${line.rotate})`,
              transitionDelay: `${line.delay}ms`,
            }}
          />
        );
      })}
      {MARKS.map((mark, i) => (
        <div
          key={i}
          className={`precision-line absolute h-3 w-3 ${aligned ? "is-aligned" : ""}`}
          style={{
            "--line-opacity": 1,
            top: mark.top,
            left: mark.left,
            transform: aligned ? undefined : "translate(10px, -6px) rotate(8deg)",
            transitionDelay: `${mark.delay}ms`,
          }}
        >
          <span
            className={`absolute inset-x-0 top-1/2 h-px -translate-y-1/2 ${
              mark.color === "exact" ? "bg-exact" : "bg-warmth"
            }`}
          />
          <span
            className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 ${
              mark.color === "exact" ? "bg-exact" : "bg-warmth"
            }`}
          />
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 sm:px-8 pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      <PrecisionGrid />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-exact">
          <span className="relative block h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-exact" />
            <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-exact" />
          </span>
          Cuidado odontológico exato
        </p>

        <h1 className="mt-6 font-display font-semibold text-ink text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-tight">
          O cuidado com o seu sorriso, na medida certa.
        </h1>

        <p className="mt-5 text-lg text-ink/70 leading-relaxed">
          Atendimento odontológico personalizado no Conj. Morada Nova, Goiânia.
          Sem volume, sem pressa — atenção dedicada ao seu tratamento.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#agendar"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-warmth px-7 py-3.5 text-base font-semibold text-paper shadow-lg shadow-warmth/20 hover:bg-[#d1684d] hover:-translate-y-0.5 transition-all"
          >
            <CalendarCheck size={19} />
            Agendar avaliação
          </a>
          <a
            href={directWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-paper px-7 py-3.5 text-base font-semibold text-ink hover:border-exact hover:text-exact transition-colors"
          >
            <MessageCircle size={19} />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
