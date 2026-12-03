import type { ReactNode } from 'react';

export const Card = ({ title, children, right }: { title: string; children: ReactNode; right?: ReactNode }) => (
  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      {right}
    </div>
    {children}
  </section>
);

export const Stat = ({ label, value, accent }: { label: string; value: string | number; accent?: string }) => (
  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
    <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
    <div className={`mt-1 text-2xl font-bold ${accent ?? 'text-slate-900'}`}>{value}</div>
  </div>
);
