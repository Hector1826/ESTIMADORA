import { describe, expect, it } from 'vitest';
import { SAMPLE_PAGES } from '../src/adapters/sampleData';
import { figmaDocumentToPages } from '../src/adapters/figmaAdapter';
import { detectFlows } from '../src/engine/flowDetector';
import { estimarProyecto } from '../src/domain/calculations';

describe('detección de flujos', () => {
  it('datos de ejemplo', () => {
    const flujos = detectFlows(SAMPLE_PAGES);
    expect(flujos.map((f) => f.nombre)).toEqual(['Inicio de sesión', 'Transferencia a terceros', 'Recarga de tiempo aire', 'Actualización de datos de perfil']);
    expect(flujos[0].escenarios).toHaveLength(5);
    expect(flujos[0].escenarios[0].titulo).toBe('Login exitoso con usuario y contraseña válidos');
    const t = estimarProyecto({ nombre: 'x', fuente: 'demo', flujos });
    expect(t.total).toBe(21);
    expect(t.factibles + t.noFactibles).toBe(21);
  });
  it('sin encabezados: cada página es un flujo y las viñetas son escenarios', () => {
    const f = detectFlows([{ text: 'Pantalla Pagos\n- Pagar servicio\n- Pagar tarjeta' }, { text: 'Pantalla Ayuda' }]);
    expect(f).toHaveLength(2);
    expect(f[0].nombre).toBe('Pantalla Pagos');
    expect(f[0].escenarios.map((s) => s.titulo)).toEqual(['Pagar servicio', 'Pagar tarjeta']);
    expect(f[1].escenarios).toHaveLength(1);
  });
  it('documento Figma', () => {
    const pages = figmaDocumentToPages({ name: 'doc', type: 'DOCUMENT', children: [
      { name: 'Login', type: 'CANVAS', children: [
        { name: 'Login OK', type: 'FRAME', children: [{ name: 't', type: 'TEXT', characters: 'Bienvenido' }] },
        { name: 'Login huella', type: 'FRAME' },
      ] },
    ] });
    const f = detectFlows(pages);
    expect(f[0].nombre).toBe('Login');
    expect(f[0].escenarios.map((s) => s.estado)).toEqual(['factible', 'no_factible']);
  });
});
