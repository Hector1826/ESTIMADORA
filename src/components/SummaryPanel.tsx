import { estimarProyecto, fmt } from '../domain/calculations';
import { FACTOR_ALCANCE, SERVICES } from '../domain/constants';
import type { Project } from '../domain/types';
import { Card, Stat } from './Card';

export const SummaryPanel = ({ project }: { project: Project }) => {
  const t = estimarProyecto(project);
  const pend = project.flujos.flatMap((f) => f.escenarios).filter((s) => !s.confirmado).length;
  return (
    <Card title={`2. Resumen – ${project.nombre}`}>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        <Stat label="Flujos" value={project.flujos.length} />
        <Stat label="Escenarios" value={t.total} />
        <Stat label="Factibles" value={t.factibles} accent="text-emerald-600" />
        <Stat label="No factibles" value={t.noFactibles} accent="text-rose-600" />
        <Stat label={`Alcances (×${FACTOR_ALCANCE})`} value={t.alcances} accent="text-indigo-600" />
        <Stat label="Horas Desarrollo" value={fmt(t.horasDesarrollo)} accent="text-indigo-700" />
      </div>
      <p className="mt-3 text-sm text-slate-600">
        Servicio por defecto: <b>{SERVICES.desarrollo.nombre}</b> ({t.factibles} × {FACTOR_ALCANCE} × {SERVICES.desarrollo.factor} = {fmt(t.horasDesarrollo)} h).
        Comparativo <b>Mantenimiento</b>: {fmt(t.horasMantenimiento)} h.
        {t.total > 0 && <> Factibilidad: {fmt((t.factibles / t.total) * 100, 1)}%.</>}
        {pend > 0 && <span className="ml-1 text-amber-700">{pend} escenario(s) sin confirmar.</span>}
      </p>
    </Card>
  );
};
