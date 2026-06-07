import { useMemo, useState } from "react";
import Footer from "../components/Footer";
import GradientBackground from "../components/GradientBackground";
import Navbar from "../components/Navbar";
import ResponsibleNotice from "../components/ResponsibleNotice";

type ToolPageProps = {
  type: "implicit" | "combined";
};

function formatPercent(value: number) {
  if (!Number.isFinite(value) || value < 0) return "—";
  return `${value.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} %`;
}

export default function ToolPage({ type }: ToolPageProps) {
  const [odd, setOdd] = useState("2.00");
  const [probA, setProbA] = useState("55");
  const [probB, setProbB] = useState("60");
  const [probC, setProbC] = useState("");

  const implicit = useMemo(() => {
    const value = Number(odd.replace(",", "."));
    return value > 1 ? 100 / value : Number.NaN;
  }, [odd]);

  const combined = useMemo(() => {
    const values = [probA, probB, probC]
      .map((value) => Number(value.replace(",", ".")))
      .filter((value) => Number.isFinite(value) && value > 0);

    if (values.length === 0) return Number.NaN;
    return values.reduce((acc, value) => acc * (value / 100), 1) * 100;
  }, [probA, probB, probC]);

  const isImplicit = type === "implicit";

  return (
    <>
      <GradientBackground />
      <Navbar />
      <main id="main-content" className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-signal-blue">Outil pédagogique</p>
        <h1 className="mt-4 text-balance text-4xl font-black leading-tight text-slate-950 sm:text-6xl">
          {isImplicit ? "Calculateur de probabilité implicite" : "Calculateur de probabilité combinée"}
        </h1>
        <p className="mt-5 max-w-3xl text-lg font-bold leading-8 text-slate-600">
          {isImplicit
            ? "Convertissez une cote décimale en probabilité théorique pour mieux comprendre le prix affiché par le marché."
            : "Multipliez plusieurs probabilités pour comprendre l’impact d’un combiné sur une lecture globale."}
        </p>

        <section className="mt-10 data-panel rounded-lg p-6">
          {isImplicit ? (
            <label className="grid gap-3 text-sm font-black text-slate-700" htmlFor="odd-input">
              Cote décimale
              <input
                id="odd-input"
                inputMode="decimal"
                value={odd}
                onChange={(event) => setOdd(event.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-950 outline-none focus:border-signal-blue focus:ring-4 focus:ring-blue-100"
              />
            </label>
          ) : (
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["prob-a", probA, setProbA, "Probabilité 1 (%)"],
                ["prob-b", probB, setProbB, "Probabilité 2 (%)"],
                ["prob-c", probC, setProbC, "Probabilité 3 optionnelle (%)"]
              ].map(([id, value, setter, label]) => (
                <label key={id as string} className="grid gap-3 text-sm font-black text-slate-700" htmlFor={id as string}>
                  {label as string}
                  <input
                    id={id as string}
                    inputMode="decimal"
                    value={value as string}
                    onChange={(event) => (setter as (value: string) => void)(event.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-950 outline-none focus:border-signal-blue focus:ring-4 focus:ring-blue-100"
                  />
                </label>
              ))}
            </div>
          )}

          <div className="mt-6 rounded-lg border border-cyan-100 bg-white/80 p-5">
            <p className="text-sm font-black uppercase text-signal-blue">Résultat pédagogique</p>
            <p className="mt-2 text-4xl font-black text-slate-950">{formatPercent(isImplicit ? implicit : combined)}</p>
          </div>
        </section>

        <div className="mt-8">
          <ResponsibleNotice />
        </div>
      </main>
      <Footer />
    </>
  );
}
