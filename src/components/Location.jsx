import { MapPin, Navigation } from "lucide-react";
import { contact } from "../config";
import { useReveal } from "../hooks/useReveal";

export default function Location() {
  const revealRef = useReveal();

  return (
    <section id="localizacao" className="px-5 sm:px-8 py-20 sm:py-28">
      <div ref={revealRef} className="reveal max-w-2xl mx-auto text-center">
        <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-exact">
          <span className="h-1 w-4 bg-exact" aria-hidden="true" />
          Localização
        </p>
        <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl text-ink leading-tight">
          Onde estamos
        </h2>

        <div className="mt-8 rounded-2xl border border-line bg-white px-6 py-6 sm:px-8 sm:py-7 text-left">
          <p className="flex items-start gap-3 font-mono text-sm text-ink leading-relaxed">
            <MapPin size={18} className="shrink-0 text-exact mt-0.5" />
            {contact.address}
          </p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-exact px-6 py-3 text-sm font-semibold text-paper hover:bg-[#195a51] transition-colors"
          >
            <MapPin size={17} />
            Abrir no Google Maps
          </a>
          <a
            href={contact.wazeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-paper px-6 py-3 text-sm font-semibold text-ink hover:border-exact hover:text-exact transition-colors"
          >
            <Navigation size={17} />
            Abrir no Waze
          </a>
        </div>
      </div>
    </section>
  );
}
