import { download, toCsv, toJson, toMarkdown } from '../export/exporters';
import type { Project } from '../domain/types';
import { useProjectStore } from '../store/useProjectStore';

export const ExportBar = ({ project }: { project: Project }) => {
  const setProject = useProjectStore((s) => s.setProject);
  const base = project.nombre.replace(/[^\w-]+/g, '_');
  const btn = 'rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-slate-100';
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium text-slate-600">Exportar:</span>
      <button className={btn} onClick={() => download(toJson(project), `${base}.json`, 'application/json')}>JSON</button>
      <button className={btn} onClick={() => download(toCsv(project), `${base}.csv`, 'text/csv;charset=utf-8')}>CSV</button>
      <button className={btn} onClick={() => download(toMarkdown(project), `${base}.md`, 'text/markdown')}>Markdown</button>
      <button className="ml-auto text-sm text-rose-700 hover:underline" onClick={() => setProject(null)}>Limpiar análisis</button>
    </div>
  );
};
