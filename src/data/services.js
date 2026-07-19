import {
  Stethoscope,
  Layers,
  Scissors,
  Puzzle,
  Sparkles,
  ShieldCheck,
  Smile,
} from "lucide-react";

// Ícones escolhidos por relação semântica com o procedimento — não "dente genérico"
// repetido. Clínica geral = diagnóstico (Stethoscope); restaurações = camadas de
// material reconstruído (Layers); cirurgias = procedimento cirúrgico (Scissors);
// próteses = peça que devolve o encaixe perdido (Puzzle); clareamento = brilho
// (Sparkles); limpeza = proteção contínua (ShieldCheck); estética = o sorriso em si (Smile).
export const SERVICES = [
  {
    icon: Stethoscope,
    title: "Clínica Geral",
    description: "Diagnóstico, prevenção e acompanhamento completo da sua saúde bucal.",
  },
  {
    icon: Layers,
    title: "Restaurações",
    description: "Reconstrução de dentes afetados por cárie ou desgaste, com material estético.",
  },
  {
    icon: Scissors,
    title: "Cirurgias",
    description: "Extrações e procedimentos cirúrgicos com técnica precisa e conforto.",
  },
  {
    icon: Puzzle,
    title: "Próteses",
    description: "Próteses fixas ou removíveis que devolvem função e naturalidade ao sorriso.",
  },
  {
    icon: Sparkles,
    title: "Clareamento",
    description: "Clareamento dental supervisionado, com resultado seguro e progressivo.",
  },
  {
    icon: ShieldCheck,
    title: "Limpeza",
    description: "Profilaxia e remoção de tártaro para manter sua saúde bucal em dia.",
  },
  {
    icon: Smile,
    title: "Estética Dental",
    description: "Harmonização do sorriso com técnicas voltadas ao resultado natural.",
  },
];
