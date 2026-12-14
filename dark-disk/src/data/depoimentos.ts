/**
 * Depoimentos: prints das conversas de WhatsApp com clientes (src/assets/depoimentos/).
 * - Uso do print decidido pelo escritório em 2026-12-14.
 * - Só entra print SEM nome, telefone ou foto do cliente (privacidade/LGPD).
 * - `texto` = transcrição da mensagem do cliente; vira o texto alternativo da imagem.
 * PENDENTE antes de publicar: autorização escrita de cada cliente (LGPD) e aval do
 * advogado sobre as frases de resultado que aparecem nos prints (Provimento 205/2021).
 */
import type { ImageMetadata } from "astro";
import aposentadoria from "../assets/depoimentos/aposentadoria.png";
import pensaoPorMorte from "../assets/depoimentos/pensao-por-morte.png";
import salarioMaternidade from "../assets/depoimentos/salario-maternidade.png";

export interface Depoimento {
  beneficio: string;
  print: ImageMetadata;
  texto: string;
}

export const depoimentos: Depoimento[] = [
  {
    beneficio: "Aposentadoria",
    print: aposentadoria,
    texto:
      "Quero agradecer de coração a vocês por toda atenção e paciência durante meu processo de aposentadoria. Foram muitos dias de espera, mas graças a Deus deu tudo certo! Estou muito feliz por ter conseguido minha aposentadoria. Obrigado pelo carinho e pelo excelente trabalho. Que Deus abençoe vocês! Vou indicar para outras pessoas com certeza!",
  },
  {
    beneficio: "Pensão por morte",
    print: pensaoPorMorte,
    texto:
      "Quero agradecer de coração a vocês por toda atenção e dedicação durante meu processo de pensão por morte. Sei que não foi fácil, mas graças a Deus e ao trabalho de vocês, deu tudo certo! Estou muito feliz com o resultado. Que Deus abençoe toda a equipe! Podem ter certeza de que vou indicar vocês para outras pessoas. Muito obrigado por tudo!",
  },
  {
    beneficio: "Salário-maternidade",
    print: salarioMaternidade,
    texto:
      "Quero agradecer de coração por toda atenção e dedicação durante o processo do salário maternidade. Que Deus abençoe seu trabalho, fiquei muito feliz com o resultado. Vou recomendar seu trabalho para outras pessoas!",
  },
];
