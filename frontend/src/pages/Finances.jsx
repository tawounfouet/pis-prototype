import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, TrendingUp, TrendingDown, Scale, Pencil } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TODAY } from "@/data/mock";
import { shortFr } from "@/lib/dates";
import Panel from "@/components/dashboard/Panel";
import RecordDialog from "@/components/RecordDialog";
import YearChart from "@/components/finances/YearChart";

const TYPES = [
  { value: "revenu", label: "Revenu", title: "Revenus", subtitle: "Ce qui est entré ce mois-ci" },
  { value: "depense", label: "Dépense", title: "Dépenses", subtitle: "Ce qui est sorti ce mois-ci" },
];
const eur = (n) => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
const sum = (items) => items.reduce((t, i) => t + i.amount, 0);

const Total = ({ icon: Icon, label, value, testId, tone = "text-slate-900" }) => (
  <div className="pis-card flex items-center gap-4 bg-white border border-[var(--pis-border)] rounded-lg px-3 py-3">
    <div className="w-11 h-11 rounded-md bg-[var(--pis-green-soft)] text-[var(--pis-green)] grid place-items-center"><Icon size={22} strokeWidth={1.7} /></div>
    <div>
      <div className="text-[13px] font-semibold text-slate-800">{label}</div>
      <div data-testid={testId} className={`text-[19px] font-bold leading-tight ${tone}`}>{value}</div>
    </div>
  </div>
);

export default function Finances() {
  const { finances, addFinance, updateFinance, deleteFinance, refs } = useApp();
  const [cursor, setCursor] = useState(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1));
  const [dialog, setDialog] = useState({ open: false, record: null, type: "depense" });
  const ym = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}`;
  const month = finances.filter((f) => f.date.startsWith(ym));
  const of = (type) => month.filter((f) => f.type === type);
  const income = sum(of("revenu"));
  const expenses = sum(of("depense"));
  const balance = income - expenses;
  const byCat = Object.entries(of("depense").reduce((m, f) => {
    const c = f.category || "Non classé";
    return { ...m, [c]: (m[c] || 0) + f.amount };
  }, {})).sort((a, b) => b[1] - a[1]);
  const save = (f) => {
    const data = { ...f, category: f.type === "depense" ? f.category || refs.expenseCategories[0] : "" };
    if (f.id) updateFinance(f.id, data);
    else addFinance(data);
  };
  const shift = (n) => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + n, 1));
  const openNew = (type) => setDialog({ open: true, record: null, type });

  return (
    <div data-testid="finances-page" className="w-full max-w-[1400px] mx-auto flex flex-col gap-3">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Finances</h1>
          <p className="text-[15px] text-slate-700">Revenus, dépenses et solde du mois</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 h-9 px-1 rounded-md border border-[var(--pis-border)] bg-white">
            <button data-testid="finances-prev-month" onClick={() => shift(-1)} className="p-1 rounded hover:bg-slate-100 transition-colors"><ChevronLeft size={16} /></button>
            <span data-testid="finances-month" className="w-[130px] text-center text-[13px] font-semibold capitalize">{cursor.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}</span>
            <button data-testid="finances-next-month" onClick={() => shift(1)} className="p-1 rounded hover:bg-slate-100 transition-colors"><ChevronRight size={16} /></button>
          </div>
          <button data-testid="finance-add-btn" onClick={() => openNew("depense")} className="flex items-center gap-2 h-9 px-4 rounded-md border border-[var(--pis-green)] text-[var(--pis-green)] text-[13px] font-semibold bg-white hover:bg-[var(--pis-green)] hover:text-white transition-colors duration-200">
            <Plus size={16} /> Ajouter
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Total testId="finances-income-total" icon={TrendingUp} label="Revenus" value={eur(income)} />
        <Total testId="finances-expense-total" icon={TrendingDown} label="Dépenses" value={eur(expenses)} />
        <Total testId="finances-balance" icon={Scale} label="Solde du mois" value={eur(balance)} tone={balance < 0 ? "text-red-600" : "text-[var(--pis-green)]"} />
      </div>
      <Panel testId="finances-budget" title="Dépenses par catégorie" subtitle="Où part mon argent ce mois-ci">
        {byCat.length === 0 && <p data-testid="finances-budget-empty" className="text-sm text-slate-500">Aucune dépense ce mois-ci.</p>}
        <ul className="flex flex-col gap-2.5">
          {byCat.map(([c, v]) => (
            <li key={c} data-testid={`budget-row-${c}`} className="grid grid-cols-[110px_1fr_96px_40px] sm:grid-cols-[160px_1fr_110px_44px] items-center gap-3 text-[13px]">
              <span className="font-semibold text-slate-900 truncate">{c}</span>
              <span className="h-3 rounded-full bg-slate-200 overflow-hidden"><span className="block h-full rounded-full bg-[var(--pis-green)] transition-[width] duration-300" style={{ width: `${(v / byCat[0][1]) * 100}%` }} /></span>
              <span className="text-right font-semibold text-slate-900">{eur(v)}</span>
              <span className="text-right text-slate-600">{Math.round((v / expenses) * 100)} %</span>
            </li>
          ))}
        </ul>
      </Panel>
      <YearChart finances={finances} year={cursor.getFullYear()} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
        {TYPES.map((t) => (
          <Panel key={t.value} testId={`finances-section-${t.value}`} title={t.title} subtitle={t.subtitle}>
            <ul className="flex flex-col gap-0.5">
              {of(t.value).length === 0 && <li data-testid={`finances-empty-${t.value}`} className="text-sm text-slate-500 py-2">Rien pour ce mois.</li>}
              {of(t.value).map((f) => (
                <li key={f.id}>
                  <button type="button" data-testid={`finance-item-${f.id}`} onClick={() => setDialog({ open: true, record: f, type: f.type })} title="Modifier" className="group w-full flex items-center gap-3 text-left rounded-md px-1.5 py-2 hover:bg-[var(--pis-green-soft)]/50 transition-colors duration-200">
                    <span className="shrink-0 w-[58px] text-center text-[12px] font-semibold text-[var(--pis-green)] bg-[var(--pis-green-soft)] rounded px-1.5 py-1">{shortFr(f.date)}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-[13.5px] text-slate-900 truncate">{f.title}</span>
                      {(f.category || f.description) && <span className="block text-[12px] text-slate-600 truncate">{[f.category, f.description].filter(Boolean).join(" · ")}</span>}
                    </span>
                    <span className="shrink-0 text-[13.5px] font-semibold text-slate-900">{t.value === "depense" ? "− " : "+ "}{eur(f.amount)}</span>
                    <Pencil size={14} className="shrink-0 text-slate-400 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" />
                  </button>
                </li>
              ))}
            </ul>
            <button data-testid={`finance-add-${t.value}-btn`} onClick={() => openNew(t.value)} className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-[var(--pis-green)] hover:underline">
              <Plus size={14} /> Ajouter
            </button>
          </Panel>
        ))}
      </div>
      <RecordDialog
        open={dialog.open}
        onOpenChange={(open) => setDialog((d) => ({ ...d, open }))}
        record={dialog.record}
        defaults={{ title: "", date: `${ym}-01`, description: "", amount: "", type: dialog.type, category: refs.expenseCategories[0] }}
        newTitle="Nouvelle opération"
        editTitle="Modifier l'opération"
        select={{ name: "type", label: "Type", options: TYPES }}
        number={{ name: "amount", label: "Montant (€)" }}
        fields={[{ name: "category", label: "Catégorie de dépense", options: refs.expenseCategories, showIf: (f) => f.type === "depense" }]}
        onSave={save}
        onDelete={deleteFinance}
        testPrefix="finance"
      />
    </div>
  );
}
