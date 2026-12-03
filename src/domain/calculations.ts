import { FACTOR_ALCANCE, SERVICES, type ServiceId } from './constants';
import type { Flow, Project } from './types';

export const alcances = (escenariosFactibles: number): number =>
  Math.max(0, escenariosFactibles) * FACTOR_ALCANCE;

export const horas = (numAlcances: number, servicio: ServiceId): number =>
  numAlcances * SERVICES[servicio].factor;

export interface Estimacion {
  total: number;
  factibles: number;
  noFactibles: number;
  alcances: number;
  horasDesarrollo: number;
  horasMantenimiento: number;
}

export const estimar = (factibles: number, total = factibles): Estimacion => {
  const a = alcances(factibles);
  return {
    total,
    factibles,
    noFactibles: total - factibles,
    alcances: a,
    horasDesarrollo: horas(a, 'desarrollo'),
    horasMantenimiento: horas(a, 'mantenimiento'),
  };
};

export const estimarFlujo = (f: Flow): Estimacion =>
  estimar(f.escenarios.filter((s) => s.estado === 'factible').length, f.escenarios.length);

export const estimarProyecto = (p: Project): Estimacion => {
  const todos = p.flujos.flatMap((f) => f.escenarios);
  return estimar(todos.filter((s) => s.estado === 'factible').length, todos.length);
};

export const fmt = (n: number, d = 2): string =>
  n.toLocaleString('es-MX', { minimumFractionDigits: d, maximumFractionDigits: d });
