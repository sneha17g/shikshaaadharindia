export function Card({ children, className = '', hover = true, ...props }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs ${
        hover ? 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-brand-blue/30' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
