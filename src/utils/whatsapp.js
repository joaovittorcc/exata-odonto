import { contact } from "../config";

/**
 * Monta o link wa.me com a mensagem pré-preenchida a partir dos dados
 * coletados no formulário de agendamento. Formato rotulado em várias
 * linhas — fácil de ler pela recepção.
 */
export function buildWhatsAppUrl({ name, phone, service, period }) {
  const message = [
    `Olá! Vim pela página da ${contact.clinicName} e gostaria de agendar uma avaliação.`,
    "",
    `Nome: ${name}`,
    `Telefone: ${phone}`,
    `Serviço de interesse: ${service}`,
    `Dia/período preferido: ${period}`,
  ].join("\n");

  return `${contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

// Link direto de contato (header / footer), sem dados de formulário.
export function directWhatsAppUrl() {
  const message = `Olá! Vim pela página da ${contact.clinicName} e gostaria de mais informações.`;
  return `${contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
