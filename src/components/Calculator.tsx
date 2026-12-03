import { useState } from 'react';
import { estimar, fmt } from '../domain/calculations';
import { FACTOR_ALCANCE, SERVICES } from '../domain/constants';
import { Card, Stat } from './Card';

export const Calculator = () => {
  const [total, setTotal] = useState(10);
  const [usarFactibles, setUsarFactibles] = useState(false);
  const [factibles, setFactibles] = useState(10);
  const fact = usarFactibles ? Math.min(factibles, total) : total;
  const r = estimar(Math.max(0, fact), Math.max(0, total));
  const num = (v: string) => Math.max(0, Math.floor(Number(v) || 0));

  return (
    <Card title="Calculadora de escenarios → alcances → horas">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-sm">Número de escenarios
          <input type="number" min={0} value={total} onChange={(e) => setTotal(num(e.target.value))} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" aria-label="Número de escenarios" />
        </label>
        <label className="flex items-center gap-2 self-end pb-2 text-sm">
          <input type="checkbox" checked={usarFactibles} onChange={(e) => setUsarFactibles(e.target.checked)} />
          Indicar cuántos son factibles
        </label>
        {usarFactibles && (
          <label className="text-sm">Escenarios factibles
            <input type="number" min={0} max={total} value={factibles} onChange={(e) => setFactibles(num(e.target.value))} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" aria-label="Escenarios factibles" />
          </label>
        )}
      </div>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Stat label={`Alcances (${r.factibles} × ${FACTOR_ALCANCE})`} value={r.alcances} accent="text-indigo-600" />
        <Stat label="Horas Desarrollo" value={fmt(r.horasDesarrollo)} accent="text-indigo-700" />
        <Stat label="Horas Mantenimiento" value={fmt(r.horasMantenimiento)} accent="text-sky-700" />
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Alcances = Escenarios factibles × {FACTOR_ALCANCE} · Desarrollo = Alcances × {SERVICES.desarrollo.factor} · Mantenimiento = Alcances × {SERVICES.mantenimiento.factor}
      </p>
    </Card>
  );
};
