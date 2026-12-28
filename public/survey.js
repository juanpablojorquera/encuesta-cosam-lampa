import { TOPIC_ICONS } from "./icons.js";

const LIKERT_4 = [
  "Totalmente en desacuerdo",
  "En desacuerdo",
  "De acuerdo",
  "Totalmente de acuerdo"
];

const CHANNEL_ICONS = {
  "Tik Tok": `<svg class="option-icon" viewBox="0 0 24 24" fill="none" stroke="#111827" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>`,
  "Instagram": `<svg class="option-icon" viewBox="0 0 24 24" fill="none" stroke="#E1306C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#E1306C"/></svg>`,
  "Whatsapp": `<svg class="option-icon" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  "Facebook": `<svg class="option-icon" viewBox="0 0 24 24" fill="none" stroke="#1877F2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
  "Radio": `<svg class="option-icon" viewBox="0 0 24 24" fill="none" stroke="#1D4E6B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M7 8 15 3"/><circle cx="8" cy="14" r="2"/><line x1="14" y1="12" x2="18" y2="12"/><line x1="14" y1="16" x2="18" y2="16"/></svg>`,
  "No me interesa recibir información de los Servicios de salud de la comuna de Lampa": `<svg class="option-icon" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>`,
  "otros": `<svg class="option-icon" viewBox="0 0 24 24" fill="none" stroke="#1D5F5B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>`
};

const FACES_SCALE = [
  { value: 5, label: "5 - Muy bien", color: "#15803D", mouth: "M 15 28 Q 24 38 33 28" },
  { value: 4, label: "4 - Bien", color: "#0F766E", mouth: "M 16 29 Q 24 35 32 29" },
  { value: 3, label: "3 - Más o menos", color: "#B45309", mouth: "M 16 31 L 32 31" },
  { value: 2, label: "2 - Mal", color: "#C2410C", mouth: "M 16 33 Q 24 27 32 33" },
  { value: 1, label: "1 - Muy mal", color: "#B91C1C", mouth: "M 15 35 Q 24 25 33 35" }
];

// 24 preguntas exactas extraídas de ENCUESTA FINAL COSAM.xlsx
const QUESTIONS = [
  {
    id: "q1_quien",
    type: "options",
    icon: TOPIC_ICONS.recepcion,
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
    icon: TOPIC_ICONS.recepcion,
    title: "Rango de edad de la persona atendida:",
    options: ["0 A 18 AÑOS", "18 A 22 AÑOS", "23 A 44 AÑOS", "45 O MAS AÑOS"]
  },
  {
    id: "q3_centro",
    type: "options",
    icon: TOPIC_ICONS.infraestructura,
    title: "Centro evaluado",
    options: ["COSAM LAMPA", "COSAM BATUCO", "SALA SIETE COLORES"]
  },
  {
    id: "q4_recepcion",
    type: "options",
    icon: TOPIC_ICONS.recepcion,
    title: "El personal administrativo y de recepción nos trató con respeto, calma y empatía.",
    options: LIKERT_4
  },
  {
    id: "q5_derivacion",
    type: "options",
    icon: TOPIC_ICONS.espera,
    title: "El tiempo transcurrido desde la derivación de mi CESFAM/CECOSF hasta la primera cita en COSAM fue razonable.",
    options: LIKERT_4
  },
  {
    id: "q6_escucha",
    type: "options",
    icon: TOPIC_ICONS.profesional,
    title: "El equipo profesional escuchó mis necesidades y preocupaciones con atención sin discriminación y sin juzgarme.",
    options: LIKERT_4
  },
  {
    id: "q7_privacidad",
    type: "options",
    icon: TOPIC_ICONS.comodidad,
    title: "Se respetó la privacidad y confidencialidad, de forma digna en todo momento.",
    options: LIKERT_4
  },
  {
    id: "q8_explicaciones_diag",
    type: "options",
    icon: TOPIC_ICONS.claridad,
    title: "Las explicaciones sobre mi diagnóstico, plan de tratamiento o medicamentos fueron claras y comprensibles.",
    options: LIKERT_4
  },
  {
    id: "q9_citacion",
    type: "options",
    icon: TOPIC_ICONS.espera,
    title: "Fue llamado dentro de un rango razonable de acuerdo a su hora de citación.",
    options: LIKERT_4
  },
  {
    id: "q10_explicaciones_cond",
    type: "options",
    icon: TOPIC_ICONS.claridad,
    title: "Las explicaciones sobre la condición, diagnóstico, apoyos o medicamentos fueron claras y fáciles de entender.",
    options: LIKERT_4
  },
  {
    id: "q11_plan_trabajo",
    type: "options",
    icon: TOPIC_ICONS.profesional,
    title: "Tomaron en cuenta nuestros gustos, fortalezas e intereses para construir el plan de trabajo o terapia.",
    options: LIKERT_4
  },
  {
    id: "q12_libertad",
    type: "options",
    icon: TOPIC_ICONS.profesional,
    title: "Tuvo libertad para aceptar o rechazar su tratamiento o procedimiento en la atención.",
    options: LIKERT_4
  },
  {
    id: "q13_orientaciones",
    type: "options",
    icon: TOPIC_ICONS.claridad,
    title: "Nos entregaron orientaciones prácticas o herramientas útiles para su día a día.",
    options: LIKERT_4
  },
  {
    id: "q14_acompanado",
    type: "options",
    icon: TOPIC_ICONS.profesional,
    title: "Solicité y pude estar acompañado en el momento de mi atención.",
    options: LIKERT_4
  },
  {
    id: "q15_coordinacion",
    type: "options",
    icon: TOPIC_ICONS.infraestructura,
    title: "La coordinación con el CESFAM, escuela u otras instituciones ha sido fluida y de apoyo.",
    options: LIKERT_4
  },
  {
    id: "q16_calidad_vida",
    type: "options",
    icon: TOPIC_ICONS.general,
    title: "Las atenciones recibidas han mejorado nuestra calidad de vida y bienestar emocional en la vida cotidiana.",
    options: LIKERT_4
  },
  {
    id: "q17_satisfaccion",
    type: "faces",
    icon: TOPIC_ICONS.general,
    title: "En general, ¿cuál es su nivel de satisfacción con la atención?"
  },
  {
    id: "q18_abierta",
    type: "text",
    icon: TOPIC_ICONS.comentario,
    title: "¿Qué aspectos del entorno, actividades administrativas (informes, solicitudes, etc.) o atenciones deberíamos mejorar o adaptar? (Opcional)"
  },
  {
    id: "q19_limpieza",
    type: "faces",
    icon: TOPIC_ICONS.limpieza,
    title: "Limpieza"
  },
  {
    id: "q20_senalizacion",
    type: "faces",
    icon: TOPIC_ICONS.senalizacion,
    title: "Señalización"
  },
  {
    id: "q21_comodidad",
    type: "faces",
    icon: TOPIC_ICONS.comodidad,
    title: "Comodidad"
  },
  {
    id: "q22_infraestructura",
    type: "faces",
    icon: TOPIC_ICONS.infraestructura,
    title: "Infraestructura general"
  },
  {
    id: "q23_sensorial",
    type: "options",
    icon: TOPIC_ICONS.comodidad,
    title: "Los espacios (salas, recepción) son tranquilos y adecuados respecto al ruido y la luz para mis necesidades sensoriales.",
    options: LIKERT_4
  },
  {
    id: "q24_canal",
    type: "options",
    icon: TOPIC_ICONS.claridad,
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

function speakText(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "es-CL";
  u.rate = 0.92;
  const voices = window.speechSynthesis.getVoices();
  const cl = voices.find((v) => v.lang.toLowerCase().startsWith("es-cl")) || voices.find((v) => v.lang.toLowerCase().startsWith("es"));
  if (cl) u.voice = cl;
  window.speechSynthesis.speak(u);
}

function stopSpeech() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function playFeedback() {
  if (navigator.vibrate) navigator.vibrate(30);
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  } catch { /* ignore audio errors */ }
}

async function submitOrQueueResponse(payload) {
  try {
    const res = await fetch("/api/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("HTTP error");
  } catch {
    const q = JSON.parse(localStorage.getItem("cosam_offline_queue") || "[]");
    q.push(payload);
    localStorage.setItem("cosam_offline_queue", JSON.stringify(q));
  }
}

async function syncOfflineQueue() {
  const q = JSON.parse(localStorage.getItem("cosam_offline_queue") || "[]");
  if (q.length === 0) return;
  const remaining = [];
  for (const item of q) {
    try {
      const res = await fetch("/api/responses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item)
      });
      if (!res.ok) remaining.push(item);
    } catch {
      remaining.push(item);
    }
  }
  localStorage.setItem("cosam_offline_queue", JSON.stringify(remaining));
}

window.addEventListener("online", syncOfflineQueue);

export async function mountSurvey(appEl, slug = "cosam") {
  syncOfflineQueue();
  let center = { name: "COSAM Lampa", slug };
  try {
    const res = await fetch(`/api/centers/public/${encodeURIComponent(slug)}`);
    if (res.ok) center = await res.json();
  } catch { /* fallback */ }

  const brandEl = document.getElementById("brand-center-name");
  if (brandEl) brandEl.textContent = center.name;

  let currentStep = 0; // 0: Bienvenida, 1..24: Preguntas, 25: Gracias
  let autoVoice = false;
  let resetTimer = null;
  const answers = { q18_abierta: "" };

  const clearTimer = () => {
    if (resetTimer) {
      clearInterval(resetTimer);
      resetTimer = null;
    }
  };

  const reset = () => {
    clearTimer();
    stopSpeech();
    Object.keys(answers).forEach((k) => delete answers[k]);
    answers.q18_abierta = "";
    currentStep = 0;
    render();
  };

  const renderWelcome = () => {
    const msg = `Encuesta de Atención ${center.name}. Es 100 por ciento anónima y nos ayuda a mejorar su atención.`;
    appEl.innerHTML = `
      <section class="card">
        <img src="/logo-salud.png" alt="Logo Dirección de Salud de Lampa" class="welcome-logo" />
        <h1 class="title-main">Encuesta de Atención</h1>
        <p class="lead-text">Queremos saber cómo fue su experiencia hoy. Sus respuestas nos ayudan a cuidar y mejorar nuestra atención.</p>
        <div class="anonymity-badge">Encuesta <strong>100 % anónima</strong> y confidencial.</div>
        <button type="button" id="btn-auto-voice" class="btn-secondary" style="margin-bottom:14px;">
          <span aria-hidden="true">${autoVoice ? "🔊" : "🔇"}</span> Asistente de voz automático: <strong>${autoVoice ? "Activado" : "Desactivado"}</strong>
        </button>
        <button type="button" id="btn-speak" class="btn-speak"><span aria-hidden="true">🔊</span> Escuchar bienvenida</button>
        <button type="button" id="btn-start" class="btn-primary">Comenzar encuesta</button>
        <div style="text-align:center; margin-top:22px; display:flex; justify-content:center; gap:18px; flex-wrap:wrap;">
          <button type="button" id="btn-kiosk" style="background:none; border:none; font-size:0.75rem; color:#94A3B8; cursor:pointer; opacity:0.7;">⛶ Modo Kiosco</button>
          <a href="/admin" style="font-size:0.75rem; color:#94A3B8; text-decoration:none; opacity:0.65;">🔒 Acceso equipo</a>
        </div>
      </section>
    `;
    document.getElementById("btn-auto-voice").addEventListener("click", () => {
      autoVoice = !autoVoice;
      if (autoVoice) speakText("Asistente de voz activado. Leeré todas las preguntas automáticamente.");
      else stopSpeech();
      renderWelcome();
    });
    document.getElementById("btn-kiosk").addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });
    document.getElementById("btn-speak").addEventListener("click", () => speakText(msg));
    document.getElementById("btn-start").addEventListener("click", () => {
      stopSpeech();
      currentStep = 1;
      render();
    });
  };

  const renderQuestion = (idx) => {
    const total = QUESTIONS.length;
    const q = QUESTIONS[idx - 1];
    const pct = Math.round((idx / total) * 100);
    const isLast = idx === total;

    if (q.type === "text") {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      appEl.innerHTML = `
        <section class="card">
          <div class="progress-wrapper">
            <div class="progress-text">Pregunta ${idx} de ${total}</div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="topic-icon-wrap">${q.icon}</div>
          <h1 class="question-title">${q.title}</h1>
          <button type="button" id="btn-speak" class="btn-speak"><span aria-hidden="true">🔊</span> Escuchar pregunta</button>
          <textarea id="comment-input" class="comment-box" placeholder="Puede escribir aquí si lo desea, o dejarlo en blanco...">${answers[q.id] || ""}</textarea>
          ${SR ? `<button type="button" id="btn-dictate" class="btn-secondary" style="margin-bottom:14px;">🎤 Dictar comentario por voz</button>` : ""}
          <div class="nav-actions">
            <button type="button" id="btn-next" class="btn-primary">Continuar</button>
            <button type="button" id="btn-back" class="btn-secondary">Volver atrás</button>
          </div>
        </section>
      `;

      const input = document.getElementById("comment-input");
      document.getElementById("btn-speak").addEventListener("click", () => speakText(q.title));
      if (autoVoice) speakText(q.title);
      if (SR) {
        const btnD = document.getElementById("btn-dictate");
        btnD.addEventListener("click", () => {
          const r = new SR();
          r.lang = "es-CL";
          btnD.textContent = "Escuchando... hable ahora";
          r.onresult = (e) => {
            const t = e.results[0][0].transcript;
            input.value = input.value ? `${input.value} ${t}` : t;
          };
          r.onend = () => { btnD.textContent = "🎤 Dictar comentario por voz"; };
          r.start();
        });
      }
      document.getElementById("btn-next").addEventListener("click", () => {
        stopSpeech();
        answers[q.id] = input.value.trim();
        currentStep += 1;
        render();
      });
      document.getElementById("btn-back").addEventListener("click", () => {
        stopSpeech();
        answers[q.id] = input.value;
        currentStep -= 1;
        render();
      });
      return;
    }

    let optionsHTML = "";
    let speechOpts = "";
    if (q.type === "faces") {
      optionsHTML = `<div class="faces-grid">` + FACES_SCALE.map((f) => `
        <button type="button" class="btn-face face-${f.value} ${answers[q.id] === f.value ? "selected" : ""}" data-value="${f.value}">
          ${faceSVG(f)}
          <span class="face-label">${f.label}</span>
        </button>
      `).join("") + `</div>`;
      speechOpts = FACES_SCALE.map((f) => f.label).join(", ");
    } else {
      optionsHTML = `<div class="options-list">` + q.options.map((opt) => `
        <button type="button" class="btn-option ${answers[q.id] === opt ? "selected" : ""}" data-value="${opt}">
          ${q.id === "q24_canal" && CHANNEL_ICONS[opt] ? CHANNEL_ICONS[opt] : ""}
          <span>${opt}</span>
        </button>
      `).join("") + `</div>`;
      speechOpts = q.options.join(", ");
    }

    appEl.innerHTML = `
      <section class="card">
        <div class="progress-wrapper">
          <div class="progress-text">Pregunta ${idx} de ${total}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="topic-icon-wrap">${q.icon}</div>
        <h1 class="question-title">${q.title}</h1>
        <button type="button" id="btn-speak" class="btn-speak"><span aria-hidden="true">🔊</span> Escuchar pregunta</button>
        ${optionsHTML}
        <div class="nav-actions">
          <button type="button" id="btn-back" class="btn-secondary">Volver atrás</button>
        </div>
        <div class="help-banner">¿Necesita ayuda? Puede pedir apoyo en recepción.</div>
      </section>
    `;

    document.getElementById("btn-speak").addEventListener("click", () => speakText(`${q.title}. Opciones: ${speechOpts}`));
    if (autoVoice) speakText(`${q.title}. Opciones: ${speechOpts}`);
    document.querySelectorAll("[data-value]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        stopSpeech();
        playFeedback();
        const v = btn.getAttribute("data-value");
        answers[q.id] = q.type === "faces" ? Number(v) : v;
        if (isLast) {
          await submitOrQueueResponse({ center_slug: center.slug, ...answers });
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
  };

  const renderThanks = () => {
    let sec = 10;
    appEl.innerHTML = `
      <section class="card text-center">
        <svg class="thank-you-icon" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#E6F2F1" stroke="#1D5F5B" stroke-width="4"/>
          <path d="M 20 33 L 28 41 L 45 23" fill="none" stroke="#1D5F5B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <h1 class="title-main">¡Muchas gracias!</h1>
        <p class="lead-text">Su respuesta fue guardada con éxito. Agradecemos su tiempo para ayudarnos a mejorar.</p>
        <p id="countdown-el" class="countdown-text">Volviendo al inicio en ${sec} segundos...</p>
        <button type="button" id="btn-restart" class="btn-primary">Responder otra encuesta</button>
      </section>
    `;
    document.getElementById("btn-restart").addEventListener("click", reset);
    clearTimer();
    resetTimer = setInterval(() => {
      sec -= 1;
      const el = document.getElementById("countdown-el");
      if (el) el.textContent = `Volviendo al inicio en ${sec} segundos...`;
      if (sec <= 0) reset();
    }, 1000);
  };

  function render() {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (currentStep === 0) renderWelcome();
    else if (currentStep >= 1 && currentStep <= QUESTIONS.length) renderQuestion(currentStep);
    else renderThanks();
  }

  render();
}
