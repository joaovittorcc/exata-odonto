import { useEffect, useState } from "react";
import { Sun, Sunset, MessageCircle, Check } from "lucide-react";
import { SERVICES } from "../data/services";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { useReveal } from "../hooks/useReveal";

const SERVICE_OPTIONS = SERVICES.map((s) => ({ value: s.title, icon: s.icon }));

const PERIOD_OPTIONS = [
  { value: "Manhã", icon: Sun },
  { value: "Tarde", icon: Sunset },
];

const TOTAL_STEPS = 3;
const STEP_LABELS = ["Seus dados", "Serviço", "Dia e período"];

// Aceita formatos como (62) 99999-9999, 62999999999, +55 62 9... — exige 10+ dígitos.
function isValidPhone(phone) {
  return phone.replace(/\D/g, "").length >= 10;
}

export default function ScheduleForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(null);
  const [touched, setTouched] = useState(false);
  const [answers, setAnswers] = useState({
    name: "",
    phone: "",
    service: "",
    period: "",
    day: "",
  });
  const revealRef = useReveal();

  useEffect(() => {
    setTouched(false);
  }, [step]);

  const nameValid = answers.name.trim().length > 0;
  const phoneValid = isValidPhone(answers.phone);
  const step1Valid = nameValid && phoneValid;

  const canAdvance =
    (step === 1 && step1Valid) || (step === 2 && answers.service) || step === 3;

  function next() {
    if (step === 1 && !step1Valid) {
      setTouched(true);
      return;
    }
    if (step < TOTAL_STEPS && canAdvance) {
      setStep(step + 1);
    }
  }
  function back() {
    if (step > 1) setStep(step - 1);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTouched(true);
    if (!answers.period) return;
    const period = answers.day.trim()
      ? `${answers.period} — ${answers.day.trim()}`
      : answers.period;
    const url = buildWhatsAppUrl({ ...answers, period });
    setSubmitted(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="agendar" className="bg-exact text-paper px-5 sm:px-8 py-20 sm:py-28">
      <div ref={revealRef} className="reveal max-w-xl mx-auto">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/70">
            Agendamento
          </p>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl leading-tight">
            Agende sua avaliação em 3 passos
          </h2>
          <p className="mt-3 text-paper/75">
            Leva menos de um minuto. Você finaliza direto no WhatsApp da clínica.
          </p>
        </div>

        {submitted ? (
          <Success url={submitted} />
        ) : (
          <div className="mt-10 rounded-3xl bg-paper/10 border border-paper/20 p-6 sm:p-8">
            <div className="mb-8">
              <div className="flex justify-between mb-2 font-mono text-xs text-paper/60">
                <span>
                  PASSO {String(step).padStart(2, "0")} / {String(TOTAL_STEPS).padStart(2, "0")}
                </span>
                <span>{STEP_LABELS[step - 1]}</span>
              </div>
              <div className="h-1.5 rounded-full bg-paper/15 overflow-hidden">
                <div
                  className="h-full bg-warmth transition-all duration-500"
                  style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
                />
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {step === 1 && (
                <fieldset className="space-y-4">
                  <legend className="font-display font-semibold text-lg mb-2">
                    Como podemos te chamar?
                  </legend>

                  <div>
                    <label htmlFor="name" className="block text-sm text-paper/70 mb-1.5">
                      Seu nome
                    </label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      value={answers.name}
                      onChange={(e) => setAnswers({ ...answers, name: e.target.value })}
                      aria-invalid={touched && !nameValid}
                      aria-describedby={touched && !nameValid ? "name-error" : undefined}
                      className="w-full rounded-xl bg-paper px-4 py-3 text-ink placeholder:text-ink/40"
                      placeholder="Ex.: Maria Silva"
                    />
                    {touched && !nameValid && (
                      <p id="name-error" className="mt-1.5 text-sm text-amber-200">
                        Informe seu nome para continuar.
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm text-paper/70 mb-1.5">
                      Seu WhatsApp (com DDD)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={answers.phone}
                      onChange={(e) => setAnswers({ ...answers, phone: e.target.value })}
                      aria-invalid={touched && !phoneValid}
                      aria-describedby={touched && !phoneValid ? "phone-error" : undefined}
                      className="w-full rounded-xl bg-paper px-4 py-3 font-mono text-ink placeholder:text-ink/40"
                      placeholder="(62) 99999-9999"
                    />
                    {touched && !phoneValid && (
                      <p id="phone-error" className="mt-1.5 text-sm text-amber-200">
                        Informe um WhatsApp válido com DDD.
                      </p>
                    )}
                  </div>
                </fieldset>
              )}

              {step === 2 && (
                <fieldset>
                  <legend className="font-display font-semibold text-lg mb-4">
                    Qual serviço você procura?
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SERVICE_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      const active = answers.service === opt.value;
                      return (
                        <button
                          type="button"
                          key={opt.value}
                          onClick={() => setAnswers({ ...answers, service: opt.value })}
                          aria-pressed={active}
                          className={`flex items-center gap-3 text-left rounded-xl border px-4 py-3.5 transition-all ${
                            active
                              ? "border-warmth bg-warmth/15 text-paper"
                              : "border-paper/20 text-paper/80 hover:border-paper/40"
                          }`}
                        >
                          <Icon
                            size={20}
                            strokeWidth={1.75}
                            className={active ? "text-warmth" : "text-paper/60"}
                          />
                          <span className="text-sm font-medium">{opt.value}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {step === 3 && (
                <fieldset className="space-y-5">
                  <div>
                    <legend className="font-display font-semibold text-lg mb-4">
                      Melhor período?
                    </legend>
                    <div
                      className="grid grid-cols-2 gap-3"
                      role="group"
                      aria-label="Melhor período"
                      aria-describedby={touched && !answers.period ? "period-error" : undefined}
                    >
                      {PERIOD_OPTIONS.map((opt) => {
                        const Icon = opt.icon;
                        const active = answers.period === opt.value;
                        return (
                          <button
                            type="button"
                            key={opt.value}
                            onClick={() => setAnswers({ ...answers, period: opt.value })}
                            aria-pressed={active}
                            className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 font-mono text-sm transition-all ${
                              active
                                ? "border-warmth bg-warmth/15 text-paper"
                                : "border-paper/20 text-paper/80 hover:border-paper/40"
                            }`}
                          >
                            <Icon
                              size={18}
                              strokeWidth={1.75}
                              className={active ? "text-warmth" : "text-paper/60"}
                            />
                            {opt.value}
                          </button>
                        );
                      })}
                    </div>
                    {touched && !answers.period && (
                      <p id="period-error" className="mt-2 text-sm text-amber-200">
                        Escolha um período para continuar.
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="day" className="block text-sm text-paper/70 mb-1.5">
                      Dia da semana (opcional)
                    </label>
                    <input
                      id="day"
                      type="text"
                      value={answers.day}
                      onChange={(e) => setAnswers({ ...answers, day: e.target.value })}
                      className="w-full rounded-xl bg-paper px-4 py-3 font-mono text-ink placeholder:text-ink/40"
                      placeholder="Ex.: terça-feira, ou qualquer dia"
                    />
                  </div>
                </fieldset>
              )}

              <div className="mt-8 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={back}
                  disabled={step === 1}
                  className="rounded-full px-5 py-2.5 text-sm font-medium border border-paper/25 text-paper/80 hover:border-paper/50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  Voltar
                </button>

                {step < TOTAL_STEPS ? (
                  <button
                    type="button"
                    onClick={next}
                    disabled={!canAdvance}
                    className="rounded-full bg-warmth px-7 py-2.5 text-sm font-semibold text-paper hover:bg-[#d1684d] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Próximo
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-warmth px-7 py-2.5 text-sm font-semibold text-paper hover:bg-[#d1684d] transition-colors"
                  >
                    <MessageCircle size={17} />
                    Enviar pelo WhatsApp
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

function Success({ url }) {
  return (
    <div className="mt-10 rounded-3xl bg-paper/10 border border-warmth/40 p-8 text-center">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-warmth text-paper">
        <Check size={28} />
      </span>
      <h3 className="mt-5 font-display font-semibold text-xl">Tudo pronto!</h3>
      <p className="mt-2 text-paper/75">
        Abrimos o WhatsApp da clínica com sua mensagem já preenchida. Não abriu?
        Use o botão abaixo.
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-warmth px-7 py-3 text-sm font-semibold text-paper hover:bg-[#d1684d] transition-colors"
      >
        <MessageCircle size={17} />
        Abrir conversa no WhatsApp
      </a>
    </div>
  );
}
