import { CONFIG } from "./config.js";

/**
 * Obtiene todas las respuestas almacenadas localmente.
 * @returns {Array<Object>}
 */
export function getStoredResponses() {
  try {
    const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Escapa un valor para CSV separado por punto y coma (;).
 * @param {string|number|null|undefined} val
 * @returns {string}
 */
function csvEscape(val) {
  const str = val === null || val === undefined ? "" : String(val);
  if (str.includes(";") || str.includes('"') || str.includes("\n") || str.includes("\r")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

const CSV_COLUMNS = [
  { key: "fechaHoraChile", label: "Fecha y hora (Chile)" },
  { key: "q1_quien", label: "¿Quién responde?" },
  { key: "q2_edad", label: "Rango de edad" },
  { key: "q3_centro", label: "Centro evaluado" },
  { key: "q4_recepcion", label: "Trato recepción" },
  { key: "q5_derivacion", label: "Tiempo derivación CESFAM/CECOSF" },
  { key: "q6_escucha", label: "Escucha profesional" },
  { key: "q7_privacidad", label: "Privacidad y confidencialidad" },
  { key: "q8_explicaciones_diag", label: "Explicaciones diagnóstico/tratamiento" },
  { key: "q9_citacion", label: "Llamado hora citación" },
  { key: "q10_explicaciones_cond", label: "Explicaciones condición/apoyos" },
  { key: "q11_plan_trabajo", label: "Gustos e intereses en plan" },
  { key: "q12_libertad", label: "Libertad aceptar/rechazar" },
  { key: "q13_orientaciones", label: "Orientaciones prácticas" },
  { key: "q14_acompanado", label: "Acompañamiento en atención" },
  { key: "q15_coordinacion", label: "Coordinación CESFAM/escuela" },
  { key: "q16_calidad_vida", label: "Mejora calidad de vida" },
  { key: "q17_satisfaccion", label: "Satisfacción general (1-5)" },
  { key: "q18_abierta", label: "Aspectos a mejorar (abierta)" },
  { key: "q19_limpieza", label: "Limpieza (1-5)" },
  { key: "q20_senalizacion", label: "Señalización (1-5)" },
  { key: "q21_comodidad", label: "Comodidad (1-5)" },
  { key: "q22_infraestructura", label: "Infraestructura general (1-5)" },
  { key: "q23_sensorial", label: "Espacios tranquilos (sensorial)" },
  { key: "q24_canal", label: "Canal de información preferido" }
];

/**
 * Genera y descarga el archivo CSV con UTF-8 BOM para Excel en Chile.
 * @param {Array<Object>} responses
 */
export function downloadCSV(responses) {
  const headers = CSV_COLUMNS.map((c) => csvEscape(c.label));
  const rows = responses.map((r) =>
    CSV_COLUMNS.map((c) => csvEscape(r[c.key])).join(";")
  );

  const csvContent = "\uFEFF" + [headers.join(";"), ...rows].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  const dateTag = new Date().toISOString().slice(0, 10);
  link.download = `encuesta_cosam_lampa_${dateTag}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Calcula el promedio simple de un campo numérico.
 * @param {Array<Object>} responses
 * @param {string} key
 * @returns {string}
 */
function calcAvg(responses, key) {
  const nums = responses.map((r) => Number(r[key])).filter((n) => !Number.isNaN(n) && n > 0);
  if (nums.length === 0) return "Sin datos";
  const sum = nums.reduce((acc, n) => acc + n, 0);
  return `${(sum / nums.length).toFixed(1)} / 5`;
}

/**
 * Renderiza la vista privada de administración (/admin).
 * @param {HTMLElement} container
 */
export function renderAdminView(container) {
  let unlocked = sessionStorage.getItem("cosam_admin_unlocked") === "1";

  const renderLogin = (errorMsg = "") => {
    container.innerHTML = `
      <section class="card">
        <h1 class="title-main">Panel del Equipo — COSAM Lampa</h1>
        <p class="lead-text">Ingrese la clave de acceso para ver los resultados y descargar el archivo Excel (CSV).</p>
        ${errorMsg ? `<div class="error-msg" role="alert">${errorMsg}</div>` : ""}
        <form id="admin-login-form">
          <label for="admin-pin" class="stat-label" style="display:block; margin-bottom:8px;">Clave de acceso</label>
          <input id="admin-pin" type="password" class="admin-input" placeholder="Ingrese la clave" autocomplete="current-password" required />
          <div class="nav-actions">
            <button type="submit" class="btn-primary">Ingresar al panel</button>
            <button type="button" id="btn-back-survey" class="btn-secondary">Volver a la encuesta</button>
          </div>
        </form>
      </section>
    `;

    document.getElementById("btn-back-survey").addEventListener("click", () => {
      window.location.href = "/";
    });

    document.getElementById("admin-login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const pin = document.getElementById("admin-pin").value.trim();
      if (pin === CONFIG.ADMIN_PIN) {
        sessionStorage.setItem("cosam_admin_unlocked", "1");
        unlocked = true;
        renderDashboard();
      } else {
        renderLogin("La clave ingresada no es correcta.");
      }
    });
  };

  const renderDashboard = () => {
    const responses = getStoredResponses();
    container.innerHTML = `
      <section class="card">
        <h1 class="title-main">Resultados — COSAM Lampa</h1>
        <p class="lead-text">Resumen de respuestas guardadas en este dispositivo.</p>

        <div class="admin-stats">
          <div class="stat-card">
            <div class="stat-label">Total de encuestas</div>
            <div class="stat-value">${responses.length}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Satisfacción general</div>
            <div class="stat-value">${calcAvg(responses, "q17_satisfaccion")}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Limpieza</div>
            <div class="stat-value">${calcAvg(responses, "q19_limpieza")}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Infraestructura</div>
            <div class="stat-value">${calcAvg(responses, "q22_infraestructura")}</div>
          </div>
        </div>

        <div class="nav-actions">
          <button type="button" id="btn-download-csv" class="btn-primary">
            Descargar resultados (CSV para Excel)
          </button>
          <button type="button" id="btn-back-survey" class="btn-secondary">
            Volver a la encuesta
          </button>
        </div>
      </section>
    `;

    document.getElementById("btn-download-csv").addEventListener("click", () => {
      downloadCSV(responses);
    });

    document.getElementById("btn-back-survey").addEventListener("click", () => {
      window.location.href = "/";
    });
  };

  if (unlocked) {
    renderDashboard();
  } else {
    renderLogin();
  }
}
