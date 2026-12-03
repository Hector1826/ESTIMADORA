import { estimarFlujo, estimarProyecto, fmt } from '../domain/calculations';
import { FACTOR_ALCANCE, SERVICES } from '../domain/constants';
import type { Project } from '../domain/types';

export const toJson = (p: Project): string => {
  const total = estimarProyecto(p);
  return JSON.stringify(
    {
      proyecto: p.nombre,
      fuente: p.fuente,
      parametros: { factorAlcance: FACTOR_ALCANCE, servicios: SERVICES },
      resumen: total,
      flujos: p.flujos.map((f) => ({ ...f, estimacion: estimarFlujo(f) })),
    },
    null,
    2,
  );
};

const csvCell = (v: unknown) => {
  const s = String(v ?? '');
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export const toCsv = (p: Project): string => {
  const head = ['Flujo', 'Escenario', 'Descripción', 'Estado', 'CNF', 'Justificación', 'Confirmado', 'Alcances', 'Horas Desarrollo', 'Horas Mantenimiento'];
  const rows = p.flujos.flatMap((f) =>
    f.escenarios.map((s) => {
      const a = s.estado === 'factible' ? FACTOR_ALCANCE : 0;
      return [f.nombre, s.titulo, s.descripcion, s.estado === 'factible' ? 'Factible' : 'No Factible', s.cnf.join(' '), s.justificacion,
        s.confirmado ? 'Sí' : 'No', a, (a * SERVICES.desarrollo.factor).toFixed(4), (a * SERVICES.mantenimiento.factor).toFixed(4)];
    }),
  );
  return '﻿' + [head, ...rows].map((r) => r.map(csvCell).join(',')).join('\n');
};

export const toMarkdown = (p: Project): string => {
  const t = estimarProyecto(p);
  const md: string[] = [
    `# Estimación de automatización E2E – ${p.nombre}`,
    '',
    `| Métrica | Valor |`, `|---|---|`,
    `| Escenarios totales | ${t.total} |`,
    `| Factibles | ${t.factibles} |`,
    `| No factibles | ${t.noFactibles} |`,
    `| Alcances (Factibles × ${FACTOR_ALCANCE}) | ${t.alcances} |`,
    `| Horas ${SERVICES.desarrollo.nombre} | ${fmt(t.horasDesarrollo)} |`,
    `| Horas ${SERVICES.mantenimiento.nombre} | ${fmt(t.horasMantenimiento)} |`,
    '',
  ];
  for (const f of p.flujos) {
    const e = estimarFlujo(f);
    md.push(`## ${f.nombre}`, '', `Factibles: ${e.factibles}/${e.total} · Alcances: ${e.alcances} · Horas Desarrollo: ${fmt(e.horasDesarrollo)} · Horas Mantenimiento: ${fmt(e.horasMantenimiento)}`, '',
      '| Escenario | Estado | CNF | Justificación |', '|---|---|---|---|');
    for (const s of f.escenarios) {
      md.push(`| ${s.titulo.replace(/\|/g, '\\|')} | ${s.estado === 'factible' ? '✅ Factible' : '❌ No Factible'} | ${s.cnf.join(', ') || '—'} | ${s.justificacion.replace(/\|/g, '\\|')} |`);
    }
    md.push('');
  }
  return md.join('\n');
};

export const download = (content: string, filename: string, mime: string) => {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  a.click();
  URL.revokeObjectURL(url);
};
