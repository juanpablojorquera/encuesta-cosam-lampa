import { CONFIG } from "./config.js";
import { renderAdminView, getStoredResponses } from "./admin.js";

const appEl = document.getElementById("app");
const btnFontDec = document.getElementById("btn-font-dec");
const btnFontInc = document.getElementById("btn-font-inc");

let fontScale = 1;
let currentStep = 0; // 0: Bienvenida, 1..24: Preguntas del Excel, 25: Gracias
let resetTimer = null;

const LIKERT_4 = [
  "Totalmente en desacuerdo",
  "En desacuerdo",
  "De acuerdo",
  "Totalmente de acuerdo"
];

// Escala de 5 caritas con SVG expresivo para preguntas de 1 a 5
const FACES_SCALE = [
  { value: 5, label: "5 - Muy bien", color: "#15803D", mouth: "M 15 28 Q 24 38 33 28" },
  { value: 4, label: "4 - Bien", color: "#0F766E", mouth: "M 16 29 Q 24 35 32 29" },
  { value: 3, label: "3 - Más o menos", color: "#B45309", mouth: "M 16 31 L 32 31" },
  { value: 2, label: "2 - Mal", color: "#C2410C", mouth: "M 16 33 Q 24 27 32 33" },
  { value: 1, label: "1 - Muy mal", color: "#B91C1C", mouth: "M 15 35 Q 24 25 33 35" }
];

// Preguntas extraídas directamente de ENCUESTA FINAL COSAM.xlsx
export const QUESTIONS = [
  {
    id: "q1_quien",
    type: "options",
    title: "¿Quién responde esta encuesta?",
    options: [
      "Usuario/a directo/a",
      "Familiar, tutor/a o cuidador/a responsable",
      "Respuestas compartidas (Usuario/a con apoyo de su cuidador/a)"
    ]
  },
  {
    id: "q2_edad",
    type: "options",
    title: "Rango de edad de la persona atendida:",
    options: ["0 A 18 AÑOS", "18 A 22 AÑOS", "23 A 44 AÑOS", "45 O MAS AÑOS"]
  },
  {
    id: "q3_centro",
    type: "options",
    title: "Centro evaluado",
    options: ["COSAM LAMPA", "COSAM BATUCO", "SALA SIETE COLORES"]
  },
  {
    id: "q4_recepcion",
    type: "options",
    title: "El personal administrativo y de recepción nos trató con respeto, calma y empatía.",
    options: LIKERT_4
  },
  {
    id: "q5_derivacion",
    type: "options",
    title: "El tiempo transcurrido desde la derivación de mi CESFAM/CECOSF hasta la primera cita en COSAM fue razonable.",
    options: LIKERT_4
  },
  {
    id: "q6_escucha",
    type: "options",
    title: "El equipo profesional escuchó mis necesidades y preocupaciones con atención sin discriminación y sin juzgarme.",
    options: LIKERT_4
  },
  {
    id: "q7_privacidad",
    type: "options",
    title: "Se respetó la privacidad y confidencialidad, de forma digna en todo momento.",
    options: LIKERT_4
  },
  {
    id: "q8_explicaciones_diag",
    type: "options",
    title: "Las explicaciones sobre mi diagnóstico, plan de tratamiento o medicamentos fueron claras y comprensibles.",
    options: LIKERT_4
  },
  {
    id: "q9_citacion",
    type: "options",
    title: "Fue llamado dentro de un rango razonable de acuerdo a su hora de citación.",
    options: LIKERT_4
  },
  {
    id: "q10_explicaciones_cond",
    type: "options",
    title: "Las explicaciones sobre la condición, diagnóstico, apoyos o medicamentos fueron claras y fáciles de entender.",
    options: LIKERT_4
  },
  {
    id: "q11_plan_trabajo",
    type: "options",
    title: "Tomaron en cuenta nuestros gustos, fortalezas e intereses para construir el plan de trabajo o terapia.",
    options: LIKERT_4
  },
  {
    id: "q12_libertad",
    type: "options",
    title: "Tuvo libertad para aceptar o rechazar su tratamiento o procedimiento en la atención.",
    options: LIKERT_4
  },
  {
    id: "q13_orientaciones",
    type: "options",
    title: "Nos entregaron orientaciones prácticas o herramientas útiles para su día a día.",
    options: LIKERT_4
  },
  {
    id: "q14_acompanado",
    type: "options",
    title: "Solicité y pude estar acompañado en el momento de mi atención.",
    options: LIKERT_4
  },
  {
    id: "q15_coordinacion",
    type: "options",
    title: "La coordinación con el CESFAM, escuela u otras instituciones ha sido fluida y de apoyo.",
    options: LIKERT_4
  },
  {
    id: "q16_calidad_vida",
    type: "options",
    title: "Las atenciones recibidas han mejorado nuestra calidad de vida y bienestar emocional en la vida cotidiana.",
    options: LIKERT_4
  },
  {
    id: "q17_satisfaccion",
    type: "faces",
    title: "En general, ¿cuál es su nivel de satisfacción con la atención?"
  },
  {
    id: "q18_abierta",
    type: "text",
    title: "¿Qué aspectos del entorno, actividades administrativas (informes, solicitudes, etc.) o atenciones deberíamos mejorar o adaptar? (Opcional)"
  },
  {
    id: "q19_limpieza",
    type: "faces",
    title: "Limpieza"
  },
  {
    id: "q20_senalizacion",
    type: "faces",
    title: "Señalización"
  },
  {
    id: "q21_comodidad",
    type: "faces",
    title: "Comodidad"
  },
  {
    id: "q22_infraestructura",
    type: "faces",
    title: "Infraestructura general"
  },
  {
    id: "q23_sensorial",
    type: "options",
    title: "Los espacios (salas, recepción) son tranquilos y adecuados respecto al ruido y la luz para mis necesidades sensoriales.",
    options: LIKERT_4
  },
  {
    id: "q24_canal",
    type: "options",
    title: "¿Qué canal prefiere para recibir información de los servicios de salud de la comuna de Lampa?",
    options: [
      "Tik Tok",
      "Instagram",
      "Whatsapp",
      "Facebook",
      "Radio",
      "No me interesa recibir información de los Servicios de salud de la comuna de Lampa",
      "otros"
    ]
  }
];

const answers = {};
function initAnswers() {
  QUESTIONS.forEach((q) => {
    answers[q.id] = q.type === "text" ? "" : null;
  });
}
initAnswers();

function faceSVG(face) {
  return `
    <svg class="face-icon" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#FFFFFF" stroke="${face.color}" stroke-width="3.5"/>
      <circle cx="17" cy="19" r="2.8" fill="${face.color}"/>
      <circle cx="31" cy="19" r="2.8" fill="${face.color}"/>
      <path d="${face.mouth}" fill="none" stroke="${face.color}" stroke-width="3.5" stroke-linecap="round"/>
    </svg>
  `;
}

function updateFontScale(delta) {
  fontScale = Math.min(1.4, Math.max(0.85, Number((fontScale + delta).toFixed(2))));
  document.documentElement.style.setProperty("--font-scale", String(fontScale));
}

btnFontDec.addEventListener("click", () => updateFontScale(-0.1));
btnFontInc.addEventListener("click", () => updateFontScale(0.1));

function speakText(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "es-CL";
  utterance.rate = 0.92;
  const voices = window.speechSynthesis.getVoices();
  const clVoice = voices.find((v) => v.lang.toLowerCase().startsWith("es-cl"))
    || voices.find((v) => v.lang.toLowerCase().startsWith("es"));
  if (clVoice) utterance.voice = clVoice;
  window.speechSynthesis.speak(utterance);
}

function stopSpeech() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function clearResetTimer() {
  if (resetTimer) {
    clearInterval(resetTimer);
    resetTimer = null;
  }
}

function resetSurvey() {
  clearResetTimer();
  stopSpeech();
  initAnswers();
  currentStep = 0;
  render();
}

function getChileTimestamp() {
  return new Intl.DateTimeFormat("es-CL", {
    timeZone: CONFIG.TIMEZONE,
    dateStyle: "short",
    timeStyle: "medium"
  }).format(new Date());
}

async function saveResponse() {
  const payload = {
    fechaHoraChile: getChileTimestamp(),
    ...answers
  };

  try {
    const existing = getStoredResponses();
    existing.push(payload);
    localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(existing));
  } catch (err) {
    console.warn("No se pudo guardar en almacenamiento local:", err);
  }

  if (CONFIG.GOOGLE_SHEETS_URL) {
    try {
      await fetch(CONFIG.GOOGLE_SHEETS_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.warn("Error enviando a Google Sheets (respaldo local activo):", err);
    }
  }
}

function renderWelcome() {
  const welcomeSpeech = "Encuesta de Atención COSAM Lampa. Esta encuesta es 100 por ciento anónima y nos ayuda a mejorar su atención. Presione Comenzar encuesta para iniciar.";

  appEl.innerHTML = `
    <section class="card">
      <div class="logo-box-welcome" aria-label="Espacio para logotipo institucional">
        ESPACIO PARA LOGOTIPO INSTITUCIONAL — DIRECCIÓN DE SALUD DE LAMPA
      </div>
      <h1 class="title-main">Encuesta de Atención — COSAM Lampa</h1>
      <p class="lead-text">
        Queremos saber cómo fue su experiencia hoy. Sus respuestas nos ayudan a cuidar y mejorar nuestra atención.
      </p>
      <div class="anonymity-badge">
        Encuesta <strong>100 % anónima</strong> y confidencial.
      </div>
      <button type="button" id="btn-speak" class="btn-speak">
        <span aria-hidden="true">🔊</span> Escuchar bienvenida
      </button>
      <button type="button" id="btn-start" class="btn-primary">
        Comenzar encuesta
      </button>
    </section>
  `;

  document.getElementById("btn-speak").addEventListener("click", () => speakText(welcomeSpeech));
  document.getElementById("btn-start").addEventListener("click", () => {
    stopSpeech();
    currentStep = 1;
    render();
  });
}

function renderQuestion(stepIndex) {
  const total = QUESTIONS.length;
  const q = QUESTIONS[stepIndex - 1];
  const progressPct = Math.round((stepIndex / total) * 100);
  const isLast = stepIndex === total;

  if (q.type === "text") {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const hasDictation = Boolean(SpeechRecognition);

    appEl.innerHTML = `
      <section class="card">
        <div class="progress-wrapper">
          <div class="progress-text">Pregunta ${stepIndex} de ${total}</div>
          <div class="progress-track" role="progressbar" aria-valuenow="${stepIndex}" aria-valuemin="1" aria-valuemax="${total}">
            <div class="progress-fill" style="width: ${progressPct}%"></div>
          </div>
        </div>

        <h1 class="question-title">${q.title}</h1>

        <button type="button" id="btn-speak" class="btn-speak">
          <span aria-hidden="true">🔊</span> Escuchar pregunta
        </button>

        <textarea id="comment-input" class="comment-box" placeholder="Puede escribir aquí si lo desea, o dejarlo en blanco...">${answers[q.id] || ""}</textarea>

        ${hasDictation ? `
          <button type="button" id="btn-dictate" class="btn-secondary" style="margin-bottom: 14px;">
            <span aria-hidden="true">🎤</span> Dictar comentario por voz
          </button>
        ` : ""}

        <div class="nav-actions">
          <button type="button" id="btn-next" class="btn-primary">Continuar</button>
          <button type="button" id="btn-back" class="btn-secondary">Volver atrás</button>
        </div>
      </section>
    `;

    const commentInput = document.getElementById("comment-input");
    document.getElementById("btn-speak").addEventListener("click", () => speakText(q.title));

    if (hasDictation) {
      const btnDictate = document.getElementById("btn-dictate");
      btnDictate.addEventListener("click", () => {
        const recognition = new SpeechRecognition();
        recognition.lang = "es-CL";
        recognition.interimResults = false;
        btnDictate.textContent = "Escuchando... hable ahora";
        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          commentInput.value = commentInput.value ? `${commentInput.value} ${transcript}` : transcript;
        };
        recognition.onend = () => {
          btnDictate.innerHTML = `<span aria-hidden="true">🎤</span> Dictar comentario por voz`;
        };
        recognition.start();
      });
    }

    document.getElementById("btn-next").addEventListener("click", () => {
      stopSpeech();
      answers[q.id] = commentInput.value.trim();
      currentStep += 1;
      render();
    });

    document.getElementById("btn-back").addEventListener("click", () => {
      stopSpeech();
      answers[q.id] = commentInput.value;
      currentStep -= 1;
      render();
    });
    return;
  }

  let optionsHTML = "";
  let speechOptions = "";

  if (q.type === "faces") {
    optionsHTML = `<div class="faces-grid">` + FACES_SCALE.map((f) => {
      const selected = answers[q.id] === f.value ? "selected" : "";
      return `
        <button type="button" class="btn-face face-${f.value} ${selected}" data-value="${f.value}">
          ${faceSVG(f)}
          <span class="face-label">${f.label}</span>
        </button>
      `;
    }).join("") + `</div>`;
    speechOptions = FACES_SCALE.map((f) => f.label).join(", ");
  } else {
    optionsHTML = `<div class="options-list">` + q.options.map((opt) => {
      const selected = answers[q.id] === opt ? "selected" : "";
      return `
        <button type="button" class="btn-option ${selected}" data-value="${opt}">
          <span>${opt}</span>
        </button>
      `;
    }).join("") + `</div>`;
    speechOptions = q.options.join(", ");
  }

  appEl.innerHTML = `
    <section class="card">
      <div class="progress-wrapper">
        <div class="progress-text">Pregunta ${stepIndex} de ${total}</div>
        <div class="progress-track" role="progressbar" aria-valuenow="${stepIndex}" aria-valuemin="1" aria-valuemax="${total}">
          <div class="progress-fill" style="width: ${progressPct}%"></div>
        </div>
      </div>

      <h1 class="question-title">${q.title}</h1>

      <button type="button" id="btn-speak" class="btn-speak">
        <span aria-hidden="true">🔊</span> Escuchar pregunta
      </button>

      ${optionsHTML}

      <div class="nav-actions">
        <button type="button" id="btn-back" class="btn-secondary">Volver atrás</button>
      </div>
    </section>
  `;

  document.getElementById("btn-speak").addEventListener("click", () => {
    speakText(`${q.title}. Opciones: ${speechOptions}`);
  });

  document.querySelectorAll("[data-value]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      stopSpeech();
      const rawVal = btn.getAttribute("data-value");
      answers[q.id] = q.type === "faces" ? Number(rawVal) : rawVal;
      if (isLast) {
        await saveResponse();
        currentStep = total + 1;
      } else {
        currentStep += 1;
      }
      render();
    });
  });

  document.getElementById("btn-back").addEventListener("click", () => {
    stopSpeech();
    currentStep -= 1;
    render();
  });
}

function renderThankYou() {
  let secondsLeft = CONFIG.AUTO_RESET_SECONDS;

  appEl.innerHTML = `
    <section class="card text-center">
      <svg class="thank-you-icon" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="#E6F2F1" stroke="#1D5F5B" stroke-width="4"/>
        <path d="M 20 33 L 28 41 L 45 23" fill="none" stroke="#1D5F5B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <h1 class="title-main">¡Muchas gracias!</h1>
      <p class="lead-text">
        Su respuesta fue guardada con éxito. Agradecemos su tiempo para ayudarnos a mejorar el COSAM de Lampa.
      </p>
      <p id="countdown-el" class="countdown-text">
        Volviendo al inicio en ${secondsLeft} segundos...
      </p>
      <button type="button" id="btn-restart" class="btn-primary">
        Responder otra encuesta
      </button>
    </section>
  `;

  document.getElementById("btn-restart").addEventListener("click", resetSurvey);

  clearResetTimer();
  resetTimer = setInterval(() => {
    secondsLeft -= 1;
    const el = document.getElementById("countdown-el");
    if (el) {
      el.textContent = `Volviendo al inicio en ${secondsLeft} segundos...`;
    }
    if (secondsLeft <= 0) {
      resetSurvey();
    }
  }, 1000);
}

function render() {
  const isAdminRoute = window.location.pathname === "/admin" || window.location.hash === "#/admin";
  if (isAdminRoute) {
    renderAdminView(appEl);
    return;
  }

  window.scrollTo({ top: 0, behavior: "instant" });

  if (currentStep === 0) {
    renderWelcome();
  } else if (currentStep >= 1 && currentStep <= QUESTIONS.length) {
    renderQuestion(currentStep);
  } else {
    renderThankYou();
  }
}

window.addEventListener("hashchange", render);
render();
