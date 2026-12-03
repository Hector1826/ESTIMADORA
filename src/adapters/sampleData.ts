import type { SourcePage } from '../engine/flowDetector';

/** Especificación de ejemplo (modo demo) que simula el texto extraído de un PDF de Figma. */
export const SAMPLE_PAGES: SourcePage[] = [
  {
    title: 'Pág. 1 – Inicio de sesión',
    text: `Flujo: Inicio de sesión
Escenario 1: Login exitoso con usuario y contraseña válidos
Dado que el usuario ingresa credenciales válidas, cuando presiona Entrar, entonces visualiza el Home.
Escenario 2: Login con contraseña incorrecta
Se muestra el mensaje de error "Usuario o contraseña incorrectos".
Escenario 3: Login con huella biométrica
El usuario accede usando su huella registrada.
Escenario 4: Validar colores y tipografía de la pantalla de login
Escenario 5: Sesión expirada por inactividad
Tras 5 minutos de inactividad se cierra la sesión.`,
  },
  {
    title: 'Pág. 2 – Transferencias',
    text: `Flujo: Transferencia a terceros
Escenario 1: Transferencia exitosa a cuenta registrada
Escenario 2: Transferencia con saldo insuficiente
Se muestra mensaje de saldo insuficiente.
Escenario 3: Compartir comprobante por WhatsApp
Escenario 4: Visualizar comprobante en PDF
Escenario 5: Alta de beneficiario nuevo
Escenario 6: Spinner de carga al confirmar transferencia`,
  },
  {
    title: 'Pág. 3 – Recargas',
    text: `Flujo: Recarga de tiempo aire
Escenario 1: Recarga exitosa con tarjeta de crédito
Escenario 2: Recarga con cuenta de cheques
Escenario 3: Seleccionar número desde la agenda del dispositivo
Escenario 4: Recarga desde flujo alterno de accesos rápidos
Escenario 5: Validar ortografía de títulos y botones`,
  },
  {
    title: 'Pág. 4 – Perfil',
    text: `Flujo: Actualización de datos de perfil
Escenario 1: Actualizar correo electrónico
Escenario 2: Adjuntar comprobante de domicilio desde la galería
Escenario 3: Cambiar foto de perfil con la cámara
Escenario 4: Consultar ubicación de sucursal más cercana
Escenario 5: Cambio de contraseña exitoso`,
  },
];
