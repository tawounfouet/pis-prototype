import * as Icons from "lucide-react";
import { governance } from "@/data/mock";
import Panel from "./Panel";

export default function Governance() {
  return (
    <Panel testId="governance-panel" title="Gouvernance des données" subtitle="Origine, validation et confidentialité de mes informations">
      <div className="grid grid-cols-1 sm:grid-cols-3 sm:divide-x divide-[var(--pis-border)] gap-y-3">
        {governance.map((g) => {
          const Icon = Icons[g.icon];
          return (
            <div key={g.key} data-testid={`governance-${g.key}`} className="flex items-center gap-3 px-2 sm:px-4 first:pl-0">
              <Icon size={20} strokeWidth={1.6} className="text-slate-700 shrink-0" />
              <div>
                <div className="text-[12.5px] font-semibold text-slate-900">{g.label}</div>
                <div className="text-[11.5px] text-slate-600">{g.value}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}
