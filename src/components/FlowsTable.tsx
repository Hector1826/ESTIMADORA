import { useState } from 'react';
import { estimarFlujo, fmt } from '../domain/calculations';
import { CNF_BY_CODE, CNF_CATALOG } from '../domain/cnfCatalog';
import { SERVICES, type ServiceId } from '../domain/constants';
import type { Flow, Project, Scenario } from '../domain/types';
import { useProjectStore } from '../store/useProjectStore';
import { Card } from './Card';

const ScenarioRow = ({ flow, s }: { flow: Flow; s: Scenario }) => {
  const { updateScenario, toggleCnf } = useProjectStore();
  const [open, setOpen] = useState(false);
  const factible = s.estado === 'factible';
  return (
    <>
      <tr className="border-t border-slate-100 align-top">
        <td className="px-3 py-2">
          <div className="font-medium">{s.titulo}</div>
          {s.descripcion && <div className="text-xs text-slate-500">{s.descripcion}</div>}
        </td>
        <td className="px-3 py-2">
          <button onClick={() => updateScenario(flow.id, s.id, factible ? { estado: 'no_factible' } : { estado: 'factible', cnf: [] })}
            title="Clic para cambiar"
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${factible ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
            {factible ? 'Factible' : 'No Factible'}
          </button>
        </td>
        <td className="px-3 py-2">
          <div className="flex flex-wrap gap-1">
            {s.cnf.map((c) => (
              <span key={c} title={CNF_BY_CODE[c].descripcion} className="rounded bg-rose-50 px-1.5 py-0.5 font-mono text-xs text-rose-700">{c}</span>
            ))}
            {s.cnf.length === 0 && <span className="text-xs text-slate-400">—</span>}
          </div>
        </td>
        <td className="px-3 py-2 text-xs text-slate-600">{s.justificacion}</td>
        <td className="px-3 py-2 whitespace-nowrap">
          <button onClick={() => setOpen(!open)} className="mr-2 text-xs font-medium text-indigo-700 hover:underline">{open ? 'Cerrar' : 'Editar'}</button>
          {s.confirmado ? <span className="text-xs text-emerald-700">✔ Confirmado</span>
            : <button onClick={() => updateScenario(flow.id, s.id, { confirmado: true })} className="text-xs font-medium text-amber-700 hover:underline">Confirmar</button>}
        </td>
      </tr>
      {open && (
        <tr className="bg-slate-50">
          <td colSpan={5} className="px-3 py-3">
            <div className="mb-2 text-xs font-semibold text-slate-600">Criterios CNF (marcar uno o más ⇒ No Factible)</div>
            <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
              {CNF_CATALOG.map((r) => (
                <label key={r.code} className="flex items-start gap-2 text-xs">
                  <input type="checkbox" checked={s.cnf.includes(r.code)} onChange={() => toggleCnf(flow.id, s.id, r.code)} />
                  <span><b className="font-mono">{r.code}</b> {r.descripcion}</span>
                </label>
              ))}
            </div>
            <label className="mt-3 block text-xs font-semibold text-slate-600">Justificación
              <textarea rows={2} className="mt-1 w-full rounded border border-slate-300 px-2 py-1 text-sm font-normal"
                value={s.justificacion} onChange={(e) => updateScenario(flow.id, s.id, { justificacion: e.target.value })} />
            </label>
          </td>
        </tr>
      )}
    </>
  );
};

export const FlowsTable = ({ project }: { project: Project }) => {
  const confirmAll = useProjectStore((s) => s.confirmAll);
  const [svc, setSvc] = useState<ServiceId>('desarrollo');
  return (
    <Card title="3. Flujos y escenarios detectados"
      right={
        <div className="flex items-center gap-2">
          <select value={svc} onChange={(e) => setSvc(e.target.value as ServiceId)} className="rounded-md border border-slate-300 px-2 py-1 text-sm">
            <option value="desarrollo">Horas: Desarrollo</option>
            <option value="mantenimiento">Horas: Mantenimiento</option>
          </select>
          <button onClick={confirmAll} className="rounded-md bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white">Confirmar todo</button>
        </div>
      }>
      <div className="grid gap-5">
        {project.flujos.map((f) => {
          const e = estimarFlujo(f);
          const h = svc === 'desarrollo' ? e.horasDesarrollo : e.horasMantenimiento;
          return (
            <div key={f.id} className="overflow-hidden rounded-lg border border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-100 px-3 py-2">
                <div>
                  <div className="font-semibold">{f.nombre}</div>
                  <div className="text-xs text-slate-500">Origen: {f.origen}</div>
                </div>
                <div className="flex flex-wrap gap-3 text-sm">
                  <span>Escenarios: <b>{e.total}</b></span>
                  <span className="text-emerald-700">Factibles: <b>{e.factibles}</b></span>
                  <span className="text-rose-700">No factibles: <b>{e.noFactibles}</b></span>
                  <span className="text-indigo-700">Alcances: <b>{e.alcances}</b></span>
                  <span className="text-indigo-800" title={SERVICES[svc].nombre}>Horas {svc === 'desarrollo' ? 'Dev' : 'Mant'}: <b>{fmt(h)}</b></span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-xs uppercase text-slate-500">
                    <tr><th className="px-3 py-2">Escenario</th><th className="px-3 py-2">Estado</th><th className="px-3 py-2">CNF</th><th className="px-3 py-2">Justificación</th><th className="px-3 py-2">Revisión</th></tr>
                  </thead>
                  <tbody>{f.escenarios.map((s) => <ScenarioRow key={s.id} flow={f} s={s} />)}</tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
