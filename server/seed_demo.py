import json
import random
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

from db import get_connection, init_db

CHILE_TZ = ZoneInfo("America/Santiago")
LIKERT_4 = ["Totalmente en desacuerdo", "En desacuerdo", "De acuerdo", "Totalmente de acuerdo"]


def seed_demo():
    init_db()
    conn = get_connection()
    cosam = conn.execute("SELECT id FROM centers WHERE slug = 'cosam'").fetchone()
    if not cosam:
        return

    now = datetime.now(CHILE_TZ)
    comentarios = [
        "Muy buena atención, muy amables en recepción.",
        "Todo limpio y tranquilo.",
        "Se agradece la paciencia del profesional.",
        "",
        "",
        "Sería bueno mejorar la señalización del segundo piso."
    ]

    for _ in range(45):
        days_ago = random.randint(0, 13)
        hour = random.choices([8, 9, 10, 11, 12, 14, 15, 16, 17], weights=[5, 12, 18, 16, 10, 12, 14, 8, 5])[0]
        dt = (now - timedelta(days=days_ago)).replace(hour=hour, minute=random.randint(0, 59), second=0)
        q17 = random.choices([5, 4, 3, 2, 1], weights=[48, 36, 10, 4, 2])[0]
        q18 = random.choice(comentarios)
        ans = {
            "q1_quien": random.choice(["Usuario/a directo/a", "Familiar, tutor/a o cuidador/a responsable", "Respuestas compartidas (Usuario/a con apoyo de su cuidador/a)"]),
            "q2_edad": random.choice(["0 A 18 AÑOS", "18 A 22 AÑOS", "23 A 44 AÑOS", "45 O MAS AÑOS"]),
            "q3_centro": "COSAM LAMPA",
            "q4_recepcion": random.choices(LIKERT_4, weights=[3, 7, 45, 45])[0],
            "q5_derivacion": random.choices(LIKERT_4, weights=[5, 15, 45, 35])[0],
            "q6_escucha": random.choices(LIKERT_4, weights=[2, 5, 40, 53])[0],
            "q7_privacidad": random.choices(LIKERT_4, weights=[2, 6, 42, 50])[0],
            "q8_explicaciones_diag": random.choices(LIKERT_4, weights=[3, 7, 45, 45])[0],
            "q9_citacion": random.choices(LIKERT_4, weights=[6, 14, 45, 35])[0],
            "q10_explicaciones_cond": random.choices(LIKERT_4, weights=[3, 7, 45, 45])[0],
            "q11_plan_trabajo": random.choices(LIKERT_4, weights=[4, 8, 45, 43])[0],
            "q12_libertad": random.choices(LIKERT_4, weights=[2, 5, 43, 50])[0],
            "q13_orientaciones": random.choices(LIKERT_4, weights=[3, 7, 45, 45])[0],
            "q14_acompanado": random.choices(LIKERT_4, weights=[4, 8, 44, 44])[0],
            "q15_coordinacion": random.choices(LIKERT_4, weights=[5, 10, 45, 40])[0],
            "q16_calidad_vida": random.choices(LIKERT_4, weights=[3, 7, 45, 45])[0],
            "q17_satisfaccion": q17,
            "q18_abierta": q18,
            "q19_limpieza": random.choices([5, 4, 3, 2, 1], weights=[48, 35, 12, 3, 2])[0],
            "q20_senalizacion": random.choices([5, 4, 3, 2, 1], weights=[40, 38, 15, 5, 2])[0],
            "q21_comodidad": random.choices([5, 4, 3, 2, 1], weights=[42, 36, 14, 5, 3])[0],
            "q22_infraestructura": random.choices([5, 4, 3, 2, 1], weights=[42, 36, 14, 5, 3])[0],
            "q23_sensorial": random.choices(LIKERT_4, weights=[4, 10, 46, 40])[0],
            "q24_canal": random.choice(["Whatsapp", "Instagram", "Facebook", "Tik Tok", "Radio"]),
        }
        conn.execute(
            """
            INSERT INTO responses (
                center_id, created_at_chile, date_chile, day_of_week, hour_of_day,
                q17_satisfaccion, q18_abierta, answers_json
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (cosam["id"], dt.strftime("%d-%m-%Y %H:%M:%S"), dt.strftime("%Y-%m-%d"), dt.weekday(), dt.hour, q17, q18, json.dumps(ans, ensure_ascii=False)),
        )

    conn.commit()
    conn.close()
    print("Datos de prueba insertados correctamente (45 respuestas con las 24 preguntas del Excel).")


if __name__ == "__main__":
    seed_demo()
