/**
 * Catálogo de No Factibilidad (CNF_01 – CNF_26).
 * `keywords` se usan por el motor heurístico (texto normalizado: minúsculas, sin acentos).
 */
export type CnfCode =
  | 'CNF_01' | 'CNF_02' | 'CNF_03' | 'CNF_04' | 'CNF_05' | 'CNF_06' | 'CNF_07'
  | 'CNF_08' | 'CNF_09' | 'CNF_10' | 'CNF_11' | 'CNF_12' | 'CNF_13' | 'CNF_14'
  | 'CNF_15' | 'CNF_16' | 'CNF_17' | 'CNF_18' | 'CNF_19' | 'CNF_20' | 'CNF_21'
  | 'CNF_22' | 'CNF_23' | 'CNF_24' | 'CNF_25' | 'CNF_26';

export interface CnfRule {
  code: CnfCode;
  descripcion: string;
  keywords: string[];
}

export const CNF_CATALOG: CnfRule[] = [
  { code: 'CNF_01', descripcion: 'Validación de estilos y diseños (look & feel).',
    keywords: ['look & feel', 'look and feel', 'estilo', 'estilos', 'color', 'colores', 'tipografia', 'alineacion', 'diseno visual', 'pixel', 'iconografia', 'responsive'] },
  { code: 'CNF_02', descripcion: 'Actualización de montos (los montos por default son estáticos).',
    keywords: ['actualizacion de monto', 'actualizar monto', 'actualiza el monto', 'monto actualizado', 'cambio de monto', 'modificar monto'] },
  { code: 'CNF_03', descripcion: 'Compartir fuera del app.',
    keywords: ['compartir', 'share', 'whatsapp', 'enviar por correo', 'redes sociales'] },
  { code: 'CNF_04', descripcion: 'Adjuntar archivos y acceso a cámara del dispositivo (adjuntar PDF, galería, biometría).',
    keywords: ['adjuntar', 'camara', 'galeria', 'fotografia', 'tomar foto', 'subir archivo', 'cargar archivo', 'escanear', 'selfie'] },
  { code: 'CNF_05', descripcion: 'Interacción con teclado para insertar datos.',
    keywords: ['teclado', 'keyboard', 'teclado numerico', 'teclado virtual'] },
  { code: 'CNF_06', descripcion: 'Animación en pantallas de navegación (spinner).',
    keywords: ['spinner', 'animacion', 'loader', 'cargando', 'skeleton', 'transicion'] },
  { code: 'CNF_07', descripcion: 'Prueba controlada (error en los servicios, tiempo en ejecutar la misma prueba).',
    keywords: ['error en el servicio', 'error de servicio', 'servicio no disponible', 'timeout', 'tiempo de espera', 'sesion expirada', 'inactividad', 'error 500', 'falla del servicio', 'intermitencia'] },
  { code: 'CNF_08', descripcion: 'Navegar en configuraciones del dispositivo, salir de la app para visitar URLs, ubicación.',
    keywords: ['configuracion del dispositivo', 'ajustes del dispositivo', 'url externa', 'navegador externo', 'sitio web', 'ubicacion', 'gps', 'geolocalizacion', 'permisos del dispositivo'] },
  { code: 'CNF_09', descripcion: 'Consultar Contacto (agenda app).',
    keywords: ['agenda', 'contactos del dispositivo', 'consultar contacto', 'lista de contactos'] },
  { code: 'CNF_10', descripcion: 'Falta de desarrollo (flujos pendientes por implementar "scrum e integraciones").',
    keywords: ['pendiente de desarrollo', 'por implementar', 'no implementado', 'fuera de alcance del sprint', 'proximo sprint', 'en construccion', 'pendiente de integracion'] },
  { code: 'CNF_11', descripcion: 'Funciones no disponibles en web (llamar a un asesor, visualizar PDFs, huellas biométricas).',
    keywords: ['llamar', 'llamada', 'asesor telefonico', 'visualizar pdf', 'ver pdf', 'abrir pdf', 'en pdf', 'descargar pdf', 'huella', 'biometri', 'face id', 'touch id', 'reconocimiento facial'] },
  { code: 'CNF_12', descripcion: 'Verificar ortografía y/o redacción de encabezados, títulos, campos, botones y links.',
    keywords: ['ortografia', 'redaccion', 'textos correctos', 'leyenda correcta', 'verificar texto'] },
  { code: 'CNF_13', descripcion: 'Complejidad en ambientación de insumos (cuentas express).',
    keywords: ['cuenta express', 'cuentas express', 'ambientacion de insumos', 'insumos complejos'] },
  { code: 'CNF_14', descripcion: 'Prueba de estrés, pruebas basadas en la experiencia.',
    keywords: ['estres', 'stress', 'carga concurrente', 'rendimiento', 'performance', 'exploratoria', 'basada en la experiencia', 'usabilidad'] },
  { code: 'CNF_15', descripcion: 'Regla de negocio (recargas con cuentas de cheques, nómina o digital).',
    keywords: ['recarga con cuenta de cheques', 'cuenta de cheques', 'cuenta de nomina', 'cuenta digital', 'recarga con nomina'] },
  { code: 'CNF_16', descripcion: 'Búsqueda de noticia en específico, contar productos contratados de un cliente.',
    keywords: ['noticia', 'contar productos', 'productos contratados', 'numero de productos'] },
  { code: 'CNF_17', descripcion: 'Desactualización del C204 por Refactor.',
    keywords: ['refactor'] },
  { code: 'CNF_18', descripcion: 'Desactualización del C204.',
    keywords: ['c204 desactualizado', 'desactualizacion del c204', 'c204'] },
  { code: 'CNF_19', descripcion: 'Dependencia con elementos nativos.',
    keywords: ['nativo', 'nativa', 'notificacion push', 'push notification', 'alerta del sistema', 'pop up nativo', 'datepicker nativo'] },
  { code: 'CNF_20', descripcion: 'Ingresar firma de forma manual, uso del token físico.',
    keywords: ['firma manual', 'firma autografa', 'firmar', 'token fisico'] },
  { code: 'CNF_21', descripcion: 'Visualizar historial de movimientos realizados desde otro portal.',
    keywords: ['otro portal', 'desde otro canal', 'movimientos de otro portal', 'historial externo'] },
  { code: 'CNF_22', descripcion: 'Falta de construcción, debido a cierre de repo local.',
    keywords: ['cierre de repo', 'repositorio cerrado', 'repo local'] },
  { code: 'CNF_23', descripcion: 'Limitaciones técnicas.',
    keywords: ['limitacion tecnica', 'limitaciones tecnicas', 'captcha', 'otp por sms', 'codigo por sms', 'doble factor'] },
  { code: 'CNF_24', descripcion: 'Casos de prueba referente a otra funcionalidad.',
    keywords: ['otra funcionalidad', 'otro modulo', 'fuera del flujo'] },
  { code: 'CNF_25', descripcion: 'Prueba en la que solo cambia la etiqueta y se valida sobre el mismo componente.',
    keywords: ['solo cambia la etiqueta', 'cambio de etiqueta', 'mismo componente', 'misma pantalla con otra etiqueta'] },
  { code: 'CNF_26', descripcion: 'Reducción por flujos alternos.',
    keywords: ['flujo alterno', 'flujos alternos', 'alterno'] },
];

export const CNF_BY_CODE: Record<CnfCode, CnfRule> = Object.fromEntries(
  CNF_CATALOG.map((r) => [r.code, r]),
) as Record<CnfCode, CnfRule>;
