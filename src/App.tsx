import { Calculator } from './components/Calculator';
import { CnfCatalogView } from './components/CnfCatalogView';
import { ExportBar } from './components/ExportBar';
import { FlowsTable } from './components/FlowsTable';
import { InputPanel } from './components/InputPanel';
import { SummaryPanel } from './components/SummaryPanel';
import { useProjectStore } from './store/useProjectStore';

export default function App() {
  const project = useProjectStore((s) => s.project);
  return (
    <div className="mx-auto max-w-7xl p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">ESTIMADORA · Factibilidad de automatización E2E</h1>
        <p className="text-sm text-slate-600">Analiza especificaciones de Figma (PDF o enlace), aplica el catálogo CNF_01–CNF_26 y estima alcances y horas.</p>
      </header>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="grid content-start gap-6 lg:col-span-2">
          <InputPanel />
          {project && (
            <>
              <SummaryPanel project={project} />
              <ExportBar project={project} />
              <FlowsTable project={project} />
            </>
          )}
        </div>
        <aside className="grid content-start gap-6">
          <Calculator />
          <CnfCatalogView project={project} />
        </aside>
      </div>
    </div>
  );
}
