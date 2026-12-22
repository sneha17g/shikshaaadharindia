export function Badge({ children, tone = 'slate', className = '' }) {
  const tones = {
    slate: 'bg-slate-100 text-slate-700',
    sky: 'bg-brand-ice text-brand-blue ring-1 ring-inset ring-brand-blue/20',
    emerald: 'bg-brand-emerald/10 text-brand-teal ring-1 ring-inset ring-brand-teal/25',
    amber: 'bg-brand-gold/20 text-[#7a5a06] ring-1 ring-inset ring-brand-gold/50',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
