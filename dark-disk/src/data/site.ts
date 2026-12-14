/**
 * Dados institucionais. Campos com PENDENTE devem ser confirmados com o
 * escritório antes da publicação (ver docs/briefing-site.md).
 */

export interface Advogado {
  nome: string;
  oab: string;
}

export const site = {
  nome: "Macedo Neto",
  descritor: "Advocacia Especializada",
  // Formato internacional, só dígitos (usado no link wa.me).
  whatsapp: "5599984329758",
  whatsappExibicao: "(99) 98432-9758",
  whatsappMensagemPadrao: "Olá! Gostaria de falar com um advogado do escritório Macedo Neto.",
  instagram: "https://www.instagram.com/advocaciamacedoneto/",
  endereco: "Rua Baima Serra, 108C, Centro — Lago da Pedra/MA",
  horario: "Das 8h30 às 18h",
  email: "macedonetoadvogado@gmail.com",
  cnpj: "63.380.250/0001-09",
  // Como reconhecer a fachada (tirado da foto; confirmar se mudar).
  fachada: "Fachada preta com o letreiro de mármore “Macedo Neto”, número 108C.",
  // Só o Dr. Macedo é advogado do escritório (os demais apenas alugam sala; não divulgar).
  advogados: [{ nome: "Francimar Moura Macedo Neto", oab: "OAB/MA 31.307" }] satisfies Advogado[],
} as const;

export function whatsappUrl(mensagem: string = site.whatsappMensagemPadrao): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
