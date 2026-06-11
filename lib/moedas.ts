// Moedas e conversão — lógica pura, sem React.

export interface Currency {
  code: string;
  label: string;
  flag: string;
}

export const CURRENCIES: Currency[] = [
  { code: "BRL", label: "Real Brasileiro", flag: "🇧🇷" },
  { code: "USD", label: "Dólar Americano", flag: "🇺🇸" },
  { code: "EUR", label: "Euro", flag: "🇪🇺" },
  { code: "GBP", label: "Libra Esterlina", flag: "🇬🇧" },
  { code: "JPY", label: "Iene Japonês", flag: "🇯🇵" },
  { code: "CAD", label: "Dólar Canadense", flag: "🇨🇦" },
  { code: "AUD", label: "Dólar Australiano", flag: "🇦🇺" },
  { code: "CHF", label: "Franco Suíço", flag: "🇨🇭" },
  { code: "ARS", label: "Peso Argentino", flag: "🇦🇷" },
];

export function currencyOf(code: string): Currency {
  return CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];
}

/**
 * Mapa de cotações: quanto VALE 1 unidade da moeda em reais.
 * Ex.: { USD: 5.04, EUR: 5.86, BRL: 1 }
 */
export type Rates = Record<string, number>;

/** Converte usando o Real como pivô. */
export function convert(amount: number, from: string, to: string, rates: Rates): number {
  const rf = from === "BRL" ? 1 : rates[from];
  const rt = to === "BRL" ? 1 : rates[to];
  if (!rf || !rt) return 0;
  return (amount * rf) / rt;
}

/** Quanto vale 1 unidade de `from` em `to` (taxa unitária). */
export function unitRate(from: string, to: string, rates: Rates): number {
  return convert(1, from, to, rates);
}

/** Formata um valor com até 2 casas (ou mais pra valores pequenos). */
export function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return "—";
  const digits = value !== 0 && Math.abs(value) < 1 ? 4 : 2;
  return value.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: digits });
}
