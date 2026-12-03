import { describe, expect, it } from 'vitest';
import { alcances, estimar, horas } from '../src/domain/calculations';

describe('fórmulas', () => {
  it('Alcances = factibles × 53', () => {
    expect(alcances(1)).toBe(53);
    expect(alcances(10)).toBe(530);
    expect(alcances(-3)).toBe(0);
  });
  it('horas por servicio', () => {
    expect(horas(53, 'desarrollo')).toBeCloseTo(12.1142857, 6);
    expect(horas(53, 'mantenimiento')).toBeCloseTo(6.0571428, 6);
  });
  it('solo cuentan los factibles', () => {
    const e = estimar(7, 10);
    expect(e.noFactibles).toBe(3);
    expect(e.alcances).toBe(371);
    expect(e.horasDesarrollo).toBeCloseTo(84.8, 6);
    expect(e.horasMantenimiento).toBeCloseTo(42.4, 6);
  });
});
