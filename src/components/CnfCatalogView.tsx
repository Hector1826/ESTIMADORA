import { CNF_CATALOG } from '../domain/cnfCatalog';
import type { Project } from '../domain/types';
import { Card } from './Card';

export const CnfCatalogView = ({ project }: { project: Project | null }) => {
  const counts = new Map<string, number>();
  project?.flujos.forEach((f) => f.escenarios.forEach((s) => s.cnf.forEach((c) => counts.set(c, (counts.get(c) ?? 0) + 1))));
  return (
    <Card title="Catálogo de No Factibilidad (CNF)">
      <ul className="max-h-96 space-y-1 overflow-y-auto pr-1 text-sm">
        {CNF_CATALOG.map((r) => (
          <li key={r.code} className="flex items-start justify-between gap-2 border-b border-slate-100 py-1">
            <span><b className="font-mono text-rose-700">{r.code}</b> {r.descripcion}</span>
            {counts.get(r.code) ? <span className="rounded-full bg-rose-100 px-2 text-xs font-semibold text-rose-800">{counts.get(r.code)}</span> : null}
          </li>
        ))}
      </ul>
    </Card>
  );
};
