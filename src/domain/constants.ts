/** Factor de alcance: cada escenario factible equivale a 53 alcances. */
export const FACTOR_ALCANCE = 53;

export type ServiceId = 'desarrollo' | 'mantenimiento';

export const SERVICES: Record<ServiceId, { id: ServiceId; nombre: string; factor: number }> = {
  desarrollo: {
    id: 'desarrollo',
    nombre: 'Automatización casos de pruebas - Desarrollo',
    factor: 0.228571428571429,
  },
  mantenimiento: {
    id: 'mantenimiento',
    nombre: 'Automatización casos de pruebas - Mantenimiento',
    factor: 0.114285714285714,
  },
};

/** Servicio aplicado por defecto al subir un PDF de Figma. */
export const DEFAULT_SERVICE: ServiceId = 'desarrollo';
