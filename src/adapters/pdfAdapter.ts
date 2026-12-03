import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { SourcePage } from '../engine/flowDetector';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

interface Item { str: string; transform: number[]; hasEOL?: boolean }

/** Extrae el texto de cada página del PDF reconstruyendo líneas por coordenada Y. */
export const parsePdf = async (file: File): Promise<SourcePage[]> => {
  const data = new Uint8Array(await file.arrayBuffer());
  const doc = await pdfjs.getDocument({ data }).promise;
  const pages: SourcePage[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const rows = new Map<number, Item[]>();
    for (const it of content.items as Item[]) {
      if (!('str' in it) || !it.str.trim()) continue;
      const y = Math.round(it.transform[5] / 3) * 3;
      (rows.get(y) ?? rows.set(y, []).get(y)!).push(it);
    }
    const text = [...rows.entries()]
      .sort((a, b) => b[0] - a[0])
      .map(([, items]) => items.sort((a, b) => a.transform[4] - b.transform[4]).map((x) => x.str).join(' ').replace(/\s+/g, ' ').trim())
      .join('\n');
    pages.push({ text });
  }
  return pages;
};
