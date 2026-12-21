import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { lifeDomains } from "@/data/mock";
import Panel from "./Panel";

export default function LifeDomains() {
  return (
    <Panel testId="domains-panel" title="Domaines de vie" subtitle="Accéder rapidement à mes informations par domaine">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {lifeDomains.map((d) => {
          const Icon = Icons[d.icon];
          return (
            <Link
              key={d.key}
              to={`/${d.key}`}
              data-testid={`domain-${d.key}`}
              className="group flex flex-col gap-1 border border-[var(--pis-border)] rounded-md px-3 py-2.5 hover:border-[var(--pis-green)] hover:bg-[var(--pis-green-soft)]/40 transition-colors duration-200"
            >
              <Icon size={20} strokeWidth={1.6} className="text-[var(--pis-green)] group-hover:scale-110 transition-transform duration-200" />
              <span className="text-[13px] font-semibold text-slate-900">{d.label}</span>
              <span className="text-[11px] text-slate-600 leading-snug">{d.desc}</span>
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}
