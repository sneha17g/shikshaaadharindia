const EYEBROW_COLORS = {
  blue: 'text-brand-blue',
  green: 'text-brand-green',
  gold: 'text-[#b57409]',
};

export function SectionHeader({ eyebrow, title, subtitle, action, accent = 'blue' }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className={`text-xs font-bold uppercase tracking-wider ${EYEBROW_COLORS[accent] || EYEBROW_COLORS.blue}`}>
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm text-slate-600 sm:text-base">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
