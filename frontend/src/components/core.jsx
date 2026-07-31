import { motion } from 'framer-motion';
import { LoaderCircle } from 'lucide-react';

export const cn = (...classes) => classes.filter(Boolean).join(' ');

export const Button = ({ className = '', variant = 'primary', children, ...props }) => {
  const variants = {
    primary: 'bg-gradient-to-r from-primary to-accent text-white shadow-premium hover:opacity-95',
    secondary: 'glass text-white hover:bg-white/10',
    ghost: 'bg-white/[0.03] text-slate-200 hover:bg-white/[0.08] border border-white/10',
    success: 'bg-success/15 text-success border border-success/30 hover:bg-success/20',
  };
  return (
    <button
      className={cn('inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5', variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card = ({ className = '', children }) => (
  <div className={cn('glass rounded-[24px] p-6 shadow-soft', className)}>{children}</div>
);

export const Input = ({ className = '', ...props }) => (
  <input
    className={cn('w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-500 focus:border-primary/70 focus:bg-slate-950/70', className)}
    {...props}
  />
);

export const Textarea = ({ className = '', ...props }) => (
  <textarea
    className={cn('w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-slate-500 focus:border-primary/70 focus:bg-slate-950/70', className)}
    {...props}
  />
);

export const Badge = ({ className = '', children }) => (
  <span className={cn('inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200', className)}>{children}</span>
);

export const SectionHeading = ({ eyebrow, title, description, align = 'left' }) => (
  <div className={cn('space-y-4', align === 'center' && 'mx-auto max-w-3xl text-center')}>
    {eyebrow && <Badge className="bg-primary/10 text-primary">{eyebrow}</Badge>}
    <div>
      <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-slate-400 md:text-lg">{description}</p>}
    </div>
  </div>
);

export const StatCard = ({ label, value, hint }) => (
  <Card className="space-y-3">
    <p className="text-sm text-slate-400">{label}</p>
    <h3 className="text-3xl font-semibold text-white">{value}</h3>
    <p className="text-xs text-slate-500">{hint}</p>
  </Card>
);

export const Skeleton = ({ className = '' }) => <div className={cn('animate-pulse rounded-2xl bg-white/5', className)} />;

export const ProgressBar = ({ value = 0, label }) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between text-sm text-slate-300">
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <div className="h-2 rounded-full bg-white/5">
      <motion.div className="h-2 rounded-full bg-gradient-to-r from-primary to-accent" initial={{ width: 0 }} animate={{ width: `${value}%` }} />
    </div>
  </div>
);

export const Loader = ({ label = 'Loading experience' }) => (
  <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-slate-400">
    <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
    <p>{label}</p>
  </div>
);

export const FloatingOrbs = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute -left-20 top-16 h-72 w-72 animate-float rounded-full bg-primary/25 blur-[120px]" />
    <div className="absolute right-0 top-40 h-80 w-80 animate-float rounded-full bg-accent/20 blur-[140px] [animation-delay:1s]" />
    <div className="absolute bottom-0 left-1/3 h-56 w-56 animate-float rounded-full bg-sky-400/10 blur-[110px] [animation-delay:2s]" />
  </div>
);
