export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const variants = {
    primary:
      'bg-brand-blue text-white hover:bg-brand-blue-dark shadow-sm focus-visible:ring-brand-blue',
    secondary:
      'bg-brand-gold text-slate-900 hover:bg-[#dfb032] shadow-sm focus-visible:ring-brand-gold',
    green:
      'bg-brand-green text-white hover:bg-brand-teal shadow-sm focus-visible:ring-brand-green',
    outline:
      'border border-slate-300 bg-white text-slate-800 hover:bg-brand-ice/60 hover:border-brand-blue/40 focus-visible:ring-brand-blue',
    ghost:
      'text-slate-700 hover:bg-brand-ice hover:text-brand-blue focus-visible:ring-brand-blue',
  };

  const sizes = {
    sm: 'px-3.5 py-1.5 text-sm',
    md: 'px-4.5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
