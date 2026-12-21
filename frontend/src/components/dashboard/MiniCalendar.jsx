import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toISO } from "@/lib/dates";
import { TODAY } from "@/data/mock";

const DAYS = ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"];

const buildGrid = (year, month) => {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const total = new Date(year, month + 1, 0).getDate();
  return [...Array(offset).fill(null), ...Array.from({ length: total }, (_, i) => new Date(year, month, i + 1))];
};

export default function MiniCalendar({ eventDates }) {
  const [cursor, setCursor] = useState(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1));
  const cells = buildGrid(cursor.getFullYear(), cursor.getMonth());
  const shift = (n) => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + n, 1));
  const title = cursor.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  const todayISO = toISO(TODAY);

  return (
    <div data-testid="mini-calendar" className="w-full">
      <div className="flex items-center justify-between mb-2">
        <button data-testid="calendar-prev" onClick={() => shift(-1)} className="p-1 rounded hover:bg-slate-100 transition-colors"><ChevronLeft size={16} /></button>
        <span data-testid="calendar-title" className="text-[13px] font-semibold capitalize">{title}</span>
        <button data-testid="calendar-next" onClick={() => shift(1)} className="p-1 rounded hover:bg-slate-100 transition-colors"><ChevronRight size={16} /></button>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center text-[11.5px]">
        {DAYS.map((d) => <span key={d} className="text-slate-600 py-1">{d}</span>)}
        {cells.map((d, i) => {
          if (!d) return <span key={`x${i}`} />;
          const iso = toISO(d);
          const isToday = iso === todayISO;
          const hasEvent = eventDates.has(iso);
          return (
            <span
              key={iso}
              data-testid={`calendar-day-${iso}`}
              className={`mx-auto w-6 h-6 grid place-items-center rounded ${
                isToday ? "bg-[var(--pis-green)] text-white font-bold" : hasEvent ? "bg-[var(--pis-green-soft)] font-bold text-slate-900" : "text-slate-800"
              }`}
            >
              {d.getDate()}
            </span>
          );
        })}
      </div>
    </div>
  );
}
