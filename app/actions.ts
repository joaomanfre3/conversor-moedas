"use server";

import type { Rates } from "@/lib/moedas";

interface RawQuote {
  bid: string;
}

/**
 * Server Action: busca quanto vale 1 unidade de cada moeda em reais.
 * Usa a AwesomeAPI (gratuita, sem token). Roda no servidor — o navegador
 * não chama a API direto. O Real é o pivô (rate = 1).
 */
export async function getRates(codes: string[]): Promise<Rates> {
  const needed = [...new Set(codes)].filter((c) => c !== "BRL");
  const rates: Rates = { BRL: 1 };
  if (needed.length === 0) return rates;

  const pairs = needed.map((c) => `${c}-BRL`).join(",");
  const res = await fetch(`https://economia.awesomeapi.com.br/json/last/${pairs}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Não foi possível buscar as cotações agora.");

  const data: Record<string, RawQuote> = await res.json();
  for (const code of needed) {
    const q = data[`${code}BRL`];
    if (q) rates[code] = parseFloat(q.bid);
  }
  return rates;
}
