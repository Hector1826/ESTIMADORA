import { useState } from 'react';
import { parsePdf } from '../adapters/pdfAdapter';
import { fetchFigma } from '../adapters/figmaAdapter';
import { SAMPLE_PAGES } from '../adapters/sampleData';
import { detectFlows, type SourcePage } from '../engine/flowDetector';
import type { Project } from '../domain/types';
import { useProjectStore } from '../store/useProjectStore';
import { Card } from './Card';

type Tab = 'pdf' | 'figma' | 'texto';

export const InputPanel = () => {
  const setProject = useProjectStore((s) => s.setProject);
  const [tab, setTab] = useState<Tab>('pdf');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [figmaUrl, setFigmaUrl] = useState('');
  const [figmaToken, setFigmaToken] = useState('');
  const [texto, setTexto] = useState('');

  const load = async (nombre: string, fuente: Project['fuente'], get: () => Promise<SourcePage[]>) => {
    setBusy(true);
    setError(null);
    try {
      const pages = await get();
      const flujos = detectFlows(pages);
      if (flujos.length === 0) throw new Error('No se detectaron flujos ni escenarios en la entrada.');
      setProject({ nombre, fuente, flujos });
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };

  const tabBtn = (t: Tab, label: string) => (
    <button onClick={() => setTab(t)}
      className={`rounded-md px-3 py-1.5 text-sm font-medium ${tab === t ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
      {label}
    </button>
  );

  return (
    <Card title="1. Entrada de especificación"
      right={<button disabled={busy} onClick={() => load('Demo – Banca móvil', 'demo', async () => SAMPLE_PAGES)}
        className="rounded-md border border-indigo-300 px-3 py-1.5 text-sm font-medium text-indigo-700 hover:bg-indigo-50">Cargar datos de ejemplo</button>}>
      <div className="mb-4 flex gap-2">{tabBtn('pdf', 'PDF (Figma)')}{tabBtn('figma', 'Enlace Figma')}{tabBtn('texto', 'Texto / especificación')}</div>

      {tab === 'pdf' && (
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 p-8 text-center hover:border-indigo-400">
          <span className="font-medium">Selecciona o arrastra un PDF exportado de Figma</span>
          <span className="mt-1 text-sm text-slate-500">Se procesa localmente en el navegador. Servicio por defecto: Desarrollo.</span>
          <input type="file" accept="application/pdf" className="hidden" disabled={busy}
            onChange={(e) => { const f = e.target.files?.[0]; if (f) load(f.name.replace(/\.pdf$/i, ''), 'pdf', () => parsePdf(f)); e.target.value = ''; }} />
        </label>
      )}

      {tab === 'figma' && (
        <div className="grid gap-3">
          <input className="rounded-md border border-slate-300 px-3 py-2" placeholder="https://www.figma.com/design/XXXXXXXX/Nombre" value={figmaUrl} onChange={(e) => setFigmaUrl(e.target.value)} />
          <input className="rounded-md border border-slate-300 px-3 py-2" type="password" placeholder="Personal Access Token de Figma" value={figmaToken} onChange={(e) => setFigmaToken(e.target.value)} />
          <p className="text-xs text-slate-500">Cada página de Figma se toma como flujo y cada frame de primer nivel como escenario. El token no se guarda.</p>
          <button disabled={busy || !figmaUrl || !figmaToken} className="justify-self-start rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
            onClick={() => load('Figma', 'figma', async () => { const r = await fetchFigma(figmaUrl, figmaToken); return r.pages; })}>Analizar Figma</button>
        </div>
      )}

      {tab === 'texto' && (
        <div className="grid gap-3">
          <textarea rows={8} className="rounded-md border border-slate-300 px-3 py-2 font-mono text-sm"
            placeholder={'Flujo: Inicio de sesión\nEscenario 1: Login exitoso\nEscenario 2: Login con huella biométrica'} value={texto} onChange={(e) => setTexto(e.target.value)} />
          <button disabled={busy || !texto.trim()} className="justify-self-start rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
            onClick={() => load('Especificación manual', 'texto', async () => [{ text: texto }])}>Analizar texto</button>
        </div>
      )}

      {busy && <p className="mt-3 text-sm text-indigo-700">Analizando…</p>}
      {error && <p className="mt-3 rounded-md bg-red-50 p-2 text-sm text-red-700">{error}</p>}
    </Card>
  );
};
