"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpDown, Loader2, RefreshCw, Repeat, TriangleAlert } from "lucide-react";
import {
  type Rates,
  CURRENCIES,
  convert,
  currencyOf,
  formatNumber,
  unitRate,
} from "@/lib/moedas";
import { getRates } from "./actions";

const STORAGE_KEY = "conversor-moedas:v1";

function parseAmount(input: string): number {
  const v = parseFloat(input.replace(/\./g, "").replace(",", "."));
  return Number.isFinite(v) ? v : 0;
}

export default function Home() {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("BRL");
  const [rates, setRates] = useState<Rates>({ BRL: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRates(await getRates(CURRENCIES.map((c) => c.code)));
      setUpdatedAt(new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
    } catch {
      setError("Não foi possível atualizar as cotações. Tente de novo.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        setFrom(s.from ?? "USD");
        setTo(s.to ?? "BRL");
        setAmount(s.amount ?? "100");
      }
    } catch {
      /* localStorage indisponível */
    }
    setHydrated(true);
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ from, to, amount }));
    } catch {
      /* ignora */
    }
  }, [from, to, amount, hydrated]);

  function swap() {
    setFrom(to);
    setTo(from);
  }

  if (!hydrated) return null;

  const numeric = parseAmount(amount);
  const result = convert(numeric, from, to, rates);
  const rate = unitRate(from, to, rates);

  const selectCls = "rounded-xl border border-black/10 bg-white py-2 pl-3 pr-9 font-semibold outline-none";

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-4 px-4 py-10">
      <header className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <Repeat size={24} style={{ color: "var(--color-accent)" }} />
          <h1 className="text-xl font-extrabold tracking-tight">Conversor de Moedas</h1>
        </div>
        <button onClick={refresh} disabled={loading} aria-label="Atualizar" className="flex h-9 w-9 items-center justify-center rounded-full bg-black/5 text-ink/60 transition hover:bg-black/10 disabled:opacity-50">
          <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
        </button>
      </header>

      {error && (
        <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          <TriangleAlert size={16} /> {error}
        </div>
      )}

      {/* De */}
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ink/40">De</span>
        <div className="flex items-center gap-2">
          <input
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="tnum w-0 flex-1 bg-transparent text-2xl font-bold outline-none"
          />
          <select value={from} onChange={(e) => setFrom(e.target.value)} className={selectCls}>
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>{c.flag} {c.code}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Inverter */}
      <div className="flex justify-center">
        <button onClick={swap} aria-label="Inverter moedas" className="-my-2 flex h-10 w-10 items-center justify-center rounded-full text-white shadow transition active:scale-90" style={{ backgroundColor: "var(--color-accent)" }}>
          <ArrowUpDown size={18} />
        </button>
      </div>

      {/* Para */}
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
        <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-ink/40">Para</span>
        <div className="flex items-center gap-2">
          <span className="tnum w-0 flex-1 truncate text-2xl font-bold" style={{ color: "var(--color-accent)" }}>
            {loading ? <Loader2 size={22} className="animate-spin text-ink/30" /> : formatNumber(result)}
          </span>
          <select value={to} onChange={(e) => setTo(e.target.value)} className={selectCls}>
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>{c.flag} {c.code}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Taxa */}
      <div className="rounded-2xl bg-white/60 px-4 py-3 text-center text-sm text-ink/60 ring-1 ring-black/5">
        1 {currencyOf(from).code} = <span className="font-bold text-ink">{formatNumber(rate)}</span> {currencyOf(to).code}
        {updatedAt && <span className="block text-xs text-ink/40">Cotação atualizada às {updatedAt}</span>}
      </div>

      <footer className="mt-auto pt-4 text-center text-xs text-ink/30">
        Cotações por AwesomeAPI · valores de referência
      </footer>
    </main>
  );
}
