import type { SourcePage } from '../engine/flowDetector';

/** Extrae la "file key" de una URL de Figma (/file/KEY/… o /design/KEY/… o /proto/KEY/…). */
export const parseFigmaKey = (url: string): string | null => {
  const m = url.match(/figma\.com\/(?:file|design|proto|board)\/([A-Za-z0-9]+)/);
  return m ? m[1] : /^[A-Za-z0-9]{10,}$/.test(url.trim()) ? url.trim() : null;
};

interface FigmaNode { name: string; type: string; characters?: string; children?: FigmaNode[] }

const collectText = (n: FigmaNode, out: string[]) => {
  if (n.type === 'TEXT' && n.characters) out.push(n.characters);
  n.children?.forEach((c) => collectText(c, out));
};

/** Convierte el documento de Figma en páginas: cada página de Figma es un flujo y cada frame de primer nivel un escenario. */
export const figmaDocumentToPages = (document: FigmaNode): SourcePage[] =>
  (document.children ?? [])
    .filter((canvas) => canvas.type === 'CANVAS')
    .map((canvas) => {
      const lines = [`Flujo: ${canvas.name}`];
      for (const frame of canvas.children ?? []) {
        if (!['FRAME', 'SECTION', 'COMPONENT', 'GROUP'].includes(frame.type)) continue;
        const texts: string[] = [];
        collectText(frame, texts);
        lines.push(`Escenario: ${frame.name}`, ...texts.map((t) => t.replace(/\n+/g, ' ')));
      }
      return { title: canvas.name, text: lines.join('\n') };
    });

/**
 * Integración con la API REST de Figma. Requiere un Personal Access Token
 * (Figma → Settings → Security → Personal access tokens). El token solo se usa en el navegador.
 */
export const fetchFigma = async (url: string, token: string): Promise<{ name: string; pages: SourcePage[] }> => {
  const key = parseFigmaKey(url);
  if (!key) throw new Error('URL de Figma no válida.');
  const res = await fetch(`https://api.figma.com/v1/files/${key}`, { headers: { 'X-Figma-Token': token } });
  if (!res.ok) throw new Error(`Figma respondió ${res.status}: verifique token y permisos del archivo.`);
  const json = (await res.json()) as { name: string; document: FigmaNode };
  return { name: json.name, pages: figmaDocumentToPages(json.document) };
};
