import base64
import csv
import io
import json
import os
import threading
import time
import urllib.error
import urllib.request
from datetime import datetime
from zoneinfo import ZoneInfo

from db import get_connection

CHILE_TZ = ZoneInfo("America/Santiago")
DAYS_ES = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]
BACKUP_INTERVAL_SECONDS = 48 * 3600  # 48 horas


def build_backup_csv() -> str:
    conn = get_connection()
    try:
        rows = conn.execute(
            """
            SELECT r.*, c.name AS center_name
            FROM responses r
            JOIN centers c ON c.id = r.center_id
            ORDER BY r.id DESC
            """
        ).fetchall()

        output = io.StringIO()
        output.write("\ufeff")
        writer = csv.writer(output, delimiter=";", quoting=csv.QUOTE_MINIMAL)
        writer.writerow([
            "ID", "Centro de Salud", "Fecha y Hora (Chile)", "Día de la Semana", "Hora",
            "Satisfacción General (1-5)", "Aspectos a mejorar (abierta)", "Respuestas JSON"
        ])
        for r in rows:
            writer.writerow([
                r["id"],
                r["center_name"],
                r["created_at_chile"],
                DAYS_ES[r["day_of_week"]],
                f"{r['hour_of_day']:02d}:00",
                r["q17_satisfaccion"],
                r["q18_abierta"] or "",
                r["answers_json"],
            ])
        return output.getvalue()
    finally:
        conn.close()


def push_backup_to_github() -> dict:
    token = os.environ.get("GITHUB_TOKEN", "").strip()
    repo = os.environ.get("GITHUB_BACKUP_REPO", "juanpablojorquera/encuesta-cosam-lampa").strip()
    file_path = "backups/respaldo_encuestas.csv"

    if not token:
        return {"ok": False, "error": "Falta configurar la variable de entorno GITHUB_TOKEN"}

    api_url = f"https://api.github.com/repos/{repo}/contents/{file_path}"
    headers = {
        "Authorization": f"Bearer {token}",
        "Accept": "application/vnd.github+json",
        "User-Agent": "encuesta-cosam-lampa-backup",
    }

    sha = None
    req_get = urllib.request.Request(api_url, headers=headers, method="GET")
    try:
        with urllib.request.urlopen(req_get, timeout=15) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            sha = data.get("sha")
    except urllib.error.HTTPError as e:
        if e.code != 404:
            return {"ok": False, "error": f"Error consultando GitHub: HTTP {e.code}"}

    csv_content = build_backup_csv()
    b64_content = base64.b64encode(csv_content.encode("utf-8")).decode("ascii")
    now_str = datetime.now(CHILE_TZ).strftime("%d-%m-%Y %H:%M")

    payload = {
        "message": f"Respaldo automático de encuestas ({now_str})",
        "content": b64_content,
        "branch": "main",
    }
    if sha:
        payload["sha"] = sha

    req_put = urllib.request.Request(
        api_url,
        data=json.dumps(payload).encode("utf-8"),
        headers={**headers, "Content-Type": "application/json"},
        method="PUT",
    )
    try:
        with urllib.request.urlopen(req_put, timeout=20) as resp:
            return {"ok": True, "status": resp.status, "timestamp": now_str}
    except urllib.error.HTTPError as e:
        return {"ok": False, "error": f"Error subiendo respaldo a GitHub: HTTP {e.code}"}


def start_backup_scheduler():
    def _loop():
        while True:
            time.sleep(BACKUP_INTERVAL_SECONDS)
            res = push_backup_to_github()
            print("Respaldo automático 48h:", res)

    t = threading.Thread(target=_loop, daemon=True)
    t.start()
