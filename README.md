# ESTIMADORA · Factibilidad de automatización E2E

App web (React + TypeScript + Vite + Tailwind) que analiza especificaciones de Figma (PDF exportado, enlace de Figma o texto), detecta flujos y escenarios, aplica el **Catálogo de No Factibilidad CNF_01–CNF_26** y estima alcances y horas.

## Fórmulas
- `Alcances = Escenarios_Factibles × 53`
- `Horas Desarrollo = Alcances × 0.228571428571429` (servicio por defecto al subir PDF)
- `Horas Mantenimiento = Alcances × 0.114285714285714`

## Uso
```bash
npm install
npm run dev      # http://localhost:5173
npm test         # pruebas de fórmulas, motor CNF y detección
npm run build
```

## Funciones
- **Entrada**: PDF (procesado en el navegador con pdfjs), enlace de Figma + Personal Access Token (API REST), texto pegado y modo demo.
- **Detección**: líneas `Flujo/Módulo/HU…` abren flujos; `Escenario/Caso/CP-01/TC-01/CA-01…` abren escenarios. Sin encabezados, cada página/frame es un flujo y sus viñetas, escenarios.
- **CNF**: motor por palabras clave (`src/domain/cnfCatalog.ts`), con código(s) y justificación. Cada escenario se puede editar (estado, CNF, justificación) y confirmar.
- **Calculadora**: escenarios (y opcionalmente factibles) → alcances, horas Desarrollo y Mantenimiento.
- **Exportación**: JSON, CSV y Markdown.

## Estructura
```
src/domain     constantes, catálogo CNF, tipos, cálculos
src/engine     motor CNF (interfaz Analyzer para enchufar un LLM) y detector de flujos
src/adapters   PDF, Figma, datos de ejemplo
src/export     exportadores
src/store      estado (Zustand, persistido en localStorage)
src/components UI
```
