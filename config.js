/**
 * Configuración centralizada de la Encuesta de Atención — COSAM Lampa.
 * Modifique estos valores según las necesidades del establecimiento.
 */
export const CONFIG = {
  // URL de la aplicación web de Google Apps Script para guardar en Google Sheets.
  // Dejar vacío ("") para usar solo almacenamiento local del navegador.
  GOOGLE_SHEETS_URL: "",

  // Clave simple para acceder al panel de administración (/admin).
  ADMIN_PIN: "cosam2026",

  // Tiempo en segundos para reiniciar automáticamente en la pantalla de agradecimiento.
  AUTO_RESET_SECONDS: 10,

  // Clave de almacenamiento local en el navegador.
  STORAGE_KEY: "cosam_lampa_encuestas_v1",

  // Zona horaria oficial de Chile.
  TIMEZONE: "America/Santiago"
};
