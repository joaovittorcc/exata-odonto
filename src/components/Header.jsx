import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { directWhatsAppUrl } from "../utils/whatsapp";

const LINKS = [
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#servicos", label: "Serviços" },
  { href: "#localizacao", label: "Localização" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(20,32,28,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2" aria-label="Exata Odontologia — início">
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-exact text-paper"
          >
            <span className="relative block h-3 w-3">
              <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-paper" />
              <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-paper" />
            </span>
          </span>
          <span className="font-display font-semibold text-lg text-ink tracking-tight">
            Exata
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Principal">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink/70 hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#agendar"
            className="inline-flex items-center rounded-full bg-warmth px-5 py-2 text-sm font-semibold text-paper shadow-sm hover:bg-[#d1684d] transition-colors"
          >
            Agendar avaliação
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 -mr-2 text-ink"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-paper/95 backdrop-blur-md border-t border-line px-5 py-4">
          <nav className="flex flex-col gap-1" aria-label="Menu mobile">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-base font-medium text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#agendar"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-warmth px-5 py-3 text-base font-semibold text-paper"
            >
              Agendar avaliação
            </a>
            <a
              href={directWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-1 py-2.5 text-sm font-medium text-ink/60"
            >
              Falar no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
