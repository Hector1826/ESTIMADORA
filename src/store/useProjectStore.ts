import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CnfCode } from '../domain/cnfCatalog';
import type { Flow, Project, Scenario } from '../domain/types';

interface State {
  project: Project | null;
  setProject: (p: Project | null) => void;
  updateScenario: (flowId: string, scenId: string, patch: Partial<Scenario>) => void;
  toggleCnf: (flowId: string, scenId: string, code: CnfCode) => void;
  confirmAll: () => void;
  renameFlow: (flowId: string, nombre: string) => void;
}

const mapScen = (p: Project, flowId: string, scenId: string, fn: (s: Scenario) => Scenario): Project => ({
  ...p,
  flujos: p.flujos.map((f: Flow) =>
    f.id !== flowId ? f : { ...f, escenarios: f.escenarios.map((s) => (s.id === scenId ? fn(s) : s)) },
  ),
});

export const useProjectStore = create<State>()(
  persist(
    (set) => ({
      project: null,
      setProject: (project) => set({ project }),
      updateScenario: (flowId, scenId, patch) =>
        set((st) => (st.project ? { project: mapScen(st.project, flowId, scenId, (s) => ({ ...s, ...patch, confirmado: patch.confirmado ?? true })) } : st)),
      toggleCnf: (flowId, scenId, code) =>
        set((st) => {
          if (!st.project) return st;
          return {
            project: mapScen(st.project, flowId, scenId, (s) => {
              const cnf = s.cnf.includes(code) ? s.cnf.filter((c) => c !== code) : [...s.cnf, code].sort();
              // Regla: si aplica al menos un CNF el escenario es No Factible.
              return { ...s, cnf, estado: cnf.length > 0 ? 'no_factible' : 'factible', confirmado: true };
            }),
          };
        }),
      confirmAll: () =>
        set((st) => (st.project ? { project: { ...st.project, flujos: st.project.flujos.map((f) => ({ ...f, escenarios: f.escenarios.map((s) => ({ ...s, confirmado: true })) })) } } : st)),
      renameFlow: (flowId, nombre) =>
        set((st) => (st.project ? { project: { ...st.project, flujos: st.project.flujos.map((f) => (f.id === flowId ? { ...f, nombre } : f)) } } : st)),
    }),
    { name: 'estimadora-project' },
  ),
);
