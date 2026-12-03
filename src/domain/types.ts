import type { CnfCode } from './cnfCatalog';

export type Factibilidad = 'factible' | 'no_factible';

export interface Scenario {
  id: string;
  titulo: string;
  descripcion: string;
  estado: Factibilidad;
  cnf: CnfCode[];
  justificacion: string;
  /** true cuando el usuario revisó/confirmó manualmente la clasificación */
  confirmado: boolean;
}

export interface Flow {
  id: string;
  nombre: string;
  origen: string;
  escenarios: Scenario[];
}

export interface Project {
  nombre: string;
  fuente: 'pdf' | 'figma' | 'demo' | 'texto';
  flujos: Flow[];
}
