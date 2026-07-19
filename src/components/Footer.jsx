import { MapPin, Instagram, MessageCircle } from "lucide-react";
import { contact } from "../config";
import { directWhatsAppUrl } from "../utils/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper px-5 sm:px-8 pt-16 pb-8">
      <div className="max-w-6xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-exact text-paper"
            >
              <span className="relative block h-3 w-3">
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-paper" />
                <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-paper" />
              </span>
            </span>
            <span className="font-display font-semibold text-lg tracking-tight">
              {contact.clinicName}
            </span>
          </div>
          <p className="mt-3 text-sm text-paper/60 leading-relaxed">
            Clínica odontológica no Conj. Morada Nova, Goiânia. Atendimento
            personalizado, do jeito exato que o seu tratamento precisa.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-paper/80">
            Onde estamos
          </h3>
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-start gap-2 text-sm text-paper/60 hover:text-paper transition-colors"
          >
            <MapPin size={18} className="shrink-0 text-exact mt-0.5" />
            {contact.address}
          </a>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-paper/80">
            Fale com a gente
          </h3>
          <div className="mt-4 flex flex-col gap-3">
            <a
              href={directWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-paper/60 hover:text-paper transition-colors"
            >
              <MessageCircle size={17} className="text-exact" />
              WhatsApp
            </a>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-paper/60 hover:text-paper transition-colors"
            >
              <Instagram size={17} className="text-exact" />
              {contact.instagramHandle}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-paper/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-paper/50">
        <p>© {new Date().getFullYear()} {contact.clinicName}. Todos os direitos reservados.</p>
        <p>
          Desenvolvido por{" "}
          <a href="#top" className="font-semibold text-paper/80 hover:text-paper transition-colors">
            Evodev Studio
          </a>
        </p>
      </div>
    </footer>
  );
}
