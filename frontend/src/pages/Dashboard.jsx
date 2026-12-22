import { useApp } from "@/context/AppContext";
import { TODAY } from "@/data/mock";
import { longFr } from "@/lib/dates";
import AddEventDialog from "@/components/dashboard/AddEventDialog";
import ProfileBar from "@/components/dashboard/ProfileBar";
import StatCards from "@/components/dashboard/StatCards";
import Timeline from "@/components/dashboard/Timeline";
import Upcoming from "@/components/dashboard/Upcoming";
import Goals from "@/components/dashboard/Goals";
import LifeDomains from "@/components/dashboard/LifeDomains";
import Governance from "@/components/dashboard/Governance";
import DailySummary from "@/components/dashboard/DailySummary";

export default function Dashboard() {
  const { session } = useApp();
  return (
    <div data-testid="dashboard" className="w-full max-w-[1400px] mx-auto flex flex-col gap-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 data-testid="greeting" className="font-serif text-[28px] font-bold text-slate-900 leading-tight">Bonjour, {session.firstName}</h1>
          <p className="text-[15px] text-slate-700">{longFr(TODAY)}</p>
        </div>
        <AddEventDialog />
      </div>
      <DailySummary />
      <ProfileBar />
      <StatCards />
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.03fr] gap-3">
        <div className="flex flex-col gap-3"><Timeline /><LifeDomains /></div>
        <div className="flex flex-col gap-3"><Upcoming /><Goals /><Governance /></div>
      </div>
    </div>
  );
}
