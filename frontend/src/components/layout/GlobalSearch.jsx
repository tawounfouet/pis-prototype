import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, CalendarDays, Target, LayoutGrid, FileText, Users, GraduationCap, Coins } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { lifeDomains } from "@/data/mock";
import { shortFr } from "@/lib/dates";

const eur = (n) => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

const norm = (s) => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function GlobalSearch({ mobile = false, onPick }) {
  const tid = (s) => (mobile ? `mobile-${s}` : s);
  const { events, timeline, goals, documents, relations, education, finances, setContext, setEditingId } = useApp();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const term = norm(q.trim());
  const match = (...fields) => fields.some((f) => norm(f).includes(term));

  const groups = !term ? [] : [
    {
      label: "Événements",
      items: [...events.map((e) => ({ ...e, editable: true })), ...timeline]
        .filter((e) => match(e.title, e.description))
        .map((e) => ({
          key: e.id, icon: CalendarDays, title: e.title, sub: `${shortFr(e.date)} · ${e.context}`,
          go: () => { setContext(e.context); navigate("/"); if (e.editable) setEditingId(e.id); },
        })),
    },
    {
      label: "Objectifs",
      items: goals.filter((g) => match(g.title)).map((g) => ({ key: g.id, icon: Target, title: g.title, sub: `Avancement : ${g.done ? 100 : g.progress} % · ${g.context}`, go: () => { setContext(g.context); navigate("/"); } })),
    },
    {
      label: "Documents",
      items: documents.filter((d) => match(d.title, d.category, d.description)).map((d) => ({ key: d.id, icon: FileText, title: d.title, sub: `${d.category}${d.date ? ` · expire le ${shortFr(d.date)} ${d.date.slice(0, 4)}` : ""}`, go: () => navigate("/documents") })),
    },
    {
      label: "Relations",
      items: relations.filter((r) => match(r.title, r.relation, r.description)).map((r) => ({ key: r.id, icon: Users, title: r.title, sub: [r.relation, r.phone].filter(Boolean).join(" · ") || "Contact", go: () => navigate("/relations") })),
    },
    {
      label: "Formation",
      items: education.filter((e) => match(e.title, e.organisme, e.description)).map((e) => ({ key: e.id, icon: GraduationCap, title: e.title, sub: [e.organisme, e.status].filter(Boolean).join(" · "), go: () => navigate("/formation") })),
    },
    {
      label: "Finances",
      items: finances.filter((f) => match(f.title, f.description)).map((f) => ({ key: f.id, icon: Coins, title: f.title, sub: `${f.type === "depense" ? "Dépense" : "Revenu"} · ${eur(f.amount)} · ${shortFr(f.date)} ${f.date.slice(0, 4)}`, go: () => navigate("/finances") })),
    },
    {
      label: "Domaines de vie",
      items: lifeDomains.filter((d) => match(d.label, d.desc)).map((d) => ({ key: d.key, icon: LayoutGrid, title: d.label, sub: d.desc, go: () => navigate(`/${d.key}`) })),
    },
  ].filter((g) => g.items.length);

  const pick = (item) => { item.go(); setQ(""); setOpen(false); onPick?.(); };

  return (
    <div className={mobile ? "relative w-full" : "relative hidden md:block w-[220px] lg:w-[300px]"}>
      <label className="flex items-center gap-2 h-9 px-3 rounded-md border border-[var(--pis-border)] bg-white focus-within:border-[var(--pis-green)] transition-colors">
        <Search size={16} className="text-slate-500" />
        <input
          data-testid={tid("global-search-input")}
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && (setQ(""), e.target.blur())}
          placeholder="Rechercher dans mes informations..."
          className="flex-1 text-sm outline-none bg-transparent placeholder:text-slate-500"
        />
      </label>
      {open && term && (
        <div data-testid={tid("global-search-results")} className={`pis-rise absolute top-11 z-50 max-h-[380px] overflow-y-auto bg-white border border-[var(--pis-border)] rounded-lg shadow-lg p-2 ${mobile ? "left-0 right-0" : "right-0 w-[360px]"}`}>
          {groups.length === 0 && <p data-testid={tid("global-search-empty")} className="px-2 py-3 text-sm text-slate-500">Aucun résultat pour « {q.trim()} ».</p>}
          {groups.map((g) => (
            <div key={g.label} className="mb-1 last:mb-0">
              <div className="px-2 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{g.label}</div>
              {g.items.map((it) => (
                <button key={it.key} type="button" data-testid={tid(`search-result-${it.key}`)} onMouseDown={(e) => { e.preventDefault(); pick(it); }} className="w-full flex items-center gap-3 px-2 py-2 rounded-md text-left hover:bg-[var(--pis-green-soft)]/60 transition-colors">
                  <it.icon size={16} className="shrink-0 text-[var(--pis-green)]" />
                  <span className="min-w-0">
                    <span className="block text-[13px] font-semibold text-slate-900 truncate">{it.title}</span>
                    <span className="block text-[11.5px] text-slate-600 truncate">{it.sub}</span>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
