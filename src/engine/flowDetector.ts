import type { Flow, Scenario } from '../domain/types';
import { ruleAnalyzer, type Analyzer } from './cnfEngine';
import { normalize } from './normalize';

/** Página de texto extraída de un PDF o de un frame/página de Figma. */
export interface SourcePage {
  title?: string;
  text: string;
}

const FLOW_RE = /^(flujo|modulo|historia de usuario|hu[\s_-]*\d+|epica|feature)\b(\s*#?\d+(\.\d+)*)?[\s:.)\-–]*/i;
const SCEN_RE = /^(escenario|scenario|caso de prueba|caso|cp[\s_-]*\d+|tc[\s_-]*\d+|criterio de aceptacion|ca[\s_-]*\d+)\b(\s*#?\d+(\.\d+)*)?[\s:.)\-–]*/i;
const BULLET_RE = /^([•▪◦\-*]|\d+[.)])\s+/;

let seq = 0;
const uid = (p: string) => `${p}-${Date.now().toString(36)}-${(seq++).toString(36)}`;

interface Draft { titulo: string; desc: string[] }
interface FlowDraft { nombre: string; origen: string; esc: Draft[]; bullets: string[] }

const cleanTitle = (line: string, re: RegExp) => {
  const l = line.replace(/\s+/g, ' ').trim();
  const m = normalize(l).match(re);
  const rest = m ? l.slice(m[0].length).trim() : '';
  return rest.length > 0 ? rest : l;
};

const toScenario = (d: Draft, analyzer: Analyzer): Scenario => {
  const descripcion = d.desc.join(' ').trim();
  return { id: uid('esc'), titulo: d.titulo, descripcion, confirmado: false, ...analyzer.classify(d.titulo, descripcion) };
};

/**
 * Detecta flujos y escenarios a partir de páginas de texto.
 * - Líneas "Flujo/Módulo/HU…" abren un flujo; si no hay, cada página es un flujo.
 * - Líneas "Escenario/Caso/CP-01/TC-01/CA-01…" abren un escenario; las siguientes forman su descripción.
 * - Si un flujo no tiene marcadores de escenario, cada viñeta/numeración se toma como escenario;
 *   si tampoco hay viñetas, el flujo completo se toma como un único escenario.
 */
export const detectFlows = (pages: SourcePage[], analyzer: Analyzer = ruleAnalyzer): Flow[] => {
  const flows: FlowDraft[] = [];
  let cur: FlowDraft | null = null;
  let esc: Draft | null = null;

  const openFlow = (nombre: string, origen: string) => {
    cur = { nombre, origen, esc: [], bullets: [] };
    flows.push(cur);
    esc = null;
  };

  const docHasFlowHeaders = pages.some((p) => p.text.split(/\r?\n/).some((l) => FLOW_RE.test(normalize(l.trim()))));

  pages.forEach((page, i) => {
    const origen = page.title ? page.title : `Página ${i + 1}`;
    const lines = page.text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    // Sin encabezados de flujo en el documento: cada página/frame es un flujo.
    if (!docHasFlowHeaders && lines.length > 0) {
      const first = page.title ?? lines.shift()!;
      openFlow(first, origen);
    }
    for (const line of lines) {
      const n = normalize(line);
      if (FLOW_RE.test(n)) {
        openFlow(cleanTitle(line, FLOW_RE), origen);
      } else if (SCEN_RE.test(n)) {
        if (!cur) openFlow(origen, origen);
        esc = { titulo: cleanTitle(line, SCEN_RE), desc: [] };
        cur!.esc.push(esc);
      } else if (esc) {
        (esc as Draft).desc.push(line);
      } else if (cur && BULLET_RE.test(line)) {
        (cur as FlowDraft).bullets.push(line.replace(BULLET_RE, '').trim());
      }
    }
  });

  return flows
    .map((f) => {
      let drafts = f.esc;
      if (drafts.length === 0) drafts = f.bullets.map((b) => ({ titulo: b, desc: [] }));
      if (drafts.length === 0) drafts = [{ titulo: f.nombre, desc: [] }];
      return { id: uid('flujo'), nombre: f.nombre, origen: f.origen, escenarios: drafts.map((d) => toScenario(d, analyzer)) };
    })
    .filter((f) => f.escenarios.length > 0);
};
