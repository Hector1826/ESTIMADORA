import { describe, expect, it } from 'vitest';
import { detectCnf, ruleAnalyzer } from '../src/engine/cnfEngine';

const codes = (t: string) => detectCnf(t).map((m) => m.code);

describe('motor CNF', () => {
  it('detecta criterios', () => {
    expect(codes('Login con huella biométrica')).toContain('CNF_11');
    expect(codes('Compartir comprobante por WhatsApp')).toContain('CNF_03');
    expect(codes('Validar colores y tipografía')).toContain('CNF_01');
    expect(codes('Spinner de carga')).toContain('CNF_06');
    expect(codes('Visualizar comprobante en PDF')).toContain('CNF_11');
    expect(codes('Recarga con cuenta de cheques')).toContain('CNF_15');
    expect(codes('Adjuntar comprobante desde la galería')).toContain('CNF_04');
  });
  it('escenario funcional es factible', () => {
    const r = ruleAnalyzer.classify('Transferencia exitosa a cuenta registrada', '');
    expect(r.estado).toBe('factible');
    expect(r.cnf).toEqual([]);
  });
  it('no factible con justificación', () => {
    const r = ruleAnalyzer.classify('Validar ortografía de títulos', '');
    expect(r.estado).toBe('no_factible');
    expect(r.cnf).toContain('CNF_12');
    expect(r.justificacion).toMatch(/CNF_12/);
  });
});
