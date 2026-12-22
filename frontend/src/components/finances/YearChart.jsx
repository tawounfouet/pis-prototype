import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";
import Panel from "@/components/dashboard/Panel";

const eur = (n) => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export default function YearChart({ finances, year }) {
  const data = Array.from({ length: 12 }, (_, m) => {
    const ym = `${year}-${String(m + 1).padStart(2, "0")}`;
    const items = finances.filter((f) => f.date.startsWith(ym));
    const total = (t) => items.filter((f) => f.type === t).reduce((s, f) => s + f.amount, 0);
    const revenus = total("revenu");
    const depenses = total("depense");
    return { mois: new Date(year, m, 1).toLocaleDateString("fr-FR", { month: "short" }), revenus, depenses, solde: revenus - depenses };
  });
  const totals = data.reduce((t, d) => ({ revenus: t.revenus + d.revenus, depenses: t.depenses + d.depenses }), { revenus: 0, depenses: 0 });

  return (
    <Panel testId="finances-year-chart" title={`Évolution du budget ${year}`} subtitle="Revenus, dépenses et solde mois par mois">
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-[13px] text-slate-700 mb-3">
        <span>Revenus de l'année : <b data-testid="year-income-total" className="text-slate-900">{eur(totals.revenus)}</b></span>
        <span>Dépenses de l'année : <b data-testid="year-expense-total" className="text-slate-900">{eur(totals.depenses)}</b></span>
        <span>Solde : <b data-testid="year-balance" className={totals.revenus - totals.depenses < 0 ? "text-red-600" : "text-[var(--pis-green)]"}>{eur(totals.revenus - totals.depenses)}</b></span>
      </div>
      <div className="h-[260px] -ml-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 5, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="mois" tick={{ fontSize: 11 }} interval={0} />
            <YAxis tick={{ fontSize: 11 }} width={48} allowDecimals={false} tickFormatter={(v) => (Math.abs(v) >= 1000 ? `${Math.round(v / 100) / 10}k` : v)} />
            <Tooltip formatter={(v) => eur(v)} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="revenus" name="Revenus" fill="#1b6b50" radius={[3, 3, 0, 0]} />
            <Bar dataKey="depenses" name="Dépenses" fill="#94a3b8" radius={[3, 3, 0, 0]} />
            <Line dataKey="solde" name="Solde" type="monotone" stroke="#0f1e3d" strokeWidth={2} dot={{ r: 3 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}
