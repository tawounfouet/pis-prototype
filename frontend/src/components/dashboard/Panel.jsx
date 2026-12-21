export default function Panel({ title, subtitle, children, className = "", testId }) {
  return (
    <section data-testid={testId} className={`pis-card bg-white border border-[var(--pis-border)] rounded-lg p-4 ${className}`}>
      <h2 className="font-serif text-[19px] font-bold text-slate-900 leading-tight">{title}</h2>
      {subtitle && <p className="text-[12px] text-slate-600 mt-0.5 mb-3">{subtitle}</p>}
      {children}
    </section>
  );
}
