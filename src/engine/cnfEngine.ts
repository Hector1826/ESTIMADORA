import { CNF_CATALOG, type CnfCode } from '../domain/cnfCatalog';
import type { Scenario } from '../domain/types';
import { normalize } from './normalize';

export interface CnfMatch {
  code: CnfCode;
  keyword: string;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Busca coincidencias por palabra completa (prefijo permitido para raíces como "biometri"). */
export const detectCnf = (texto: string): CnfMatch[] => {
  const t = normalize(texto);
  const out: CnfMatch[] = [];
  for (const rule of CNF_CATALOG) {
    for (const kw of rule.keywords) {
      const k = normalize(kw);
      const re = new RegExp(`(^|[^a-z0-9])${escapeRe(k)}`, 'i');
      if (re.test(t)) {
        out.push({ code: rule.code, keyword: kw });
        break;
      }
    }
  }
  return out;
};

/** Punto de extensión: cualquier analizador (reglas, LLM, etc.) que clasifique escenarios. */
export interface Analyzer {
  classify(titulo: string, descripcion: string): Pick<Scenario, 'estado' | 'cnf' | 'justificacion'>;
}

export const ruleAnalyzer: Analyzer = {
  classify(titulo, descripcion) {
    const matches = detectCnf(`${titulo} ${descripcion}`);
    if (matches.length === 0) {
      return { estado: 'factible', cnf: [], justificacion: 'No aplica ningún criterio CNF: flujo funcional automatizable E2E.' };
    }
    return {
      estado: 'no_factible',
      cnf: matches.map((m) => m.code),
      justificacion: matches.map((m) => `${m.code}: se detectó "${m.keyword}"`).join('; '),
    };
  },
};
