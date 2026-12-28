# Conexión a Google Sheets (Opcional)

La encuesta guarda automáticamente todas las respuestas en el navegador (`localStorage`) como respaldo. Si desea enviar las respuestas en tiempo real a una hoja de cálculo de Google Sheets:

1. Abra o cree una hoja en **Google Sheets** con los siguientes encabezados en la fila 1:
   `Fecha y hora (Chile)` | `P1 Trato` | `P2 Profesional` | `P3 Claridad` | `P4 Espera` | `P5 Privacidad` | `P6 General` | `Comentario`
2. Vaya a **Extensiones → Apps Script** y pegue el siguiente código:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    data.fechaHoraChile,
    data.p1_recepcion,
    data.p2_profesional,
    data.p3_claridad,
    data.p4_espera,
    data.p5_privacidad,
    data.p6_general,
    data.comentario
  ]);
  return ContentService.createTextOutput(JSON.stringify({ status: "ok" }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Haga clic en **Implementar → Nueva implementación → Aplicación web**, seleccione acceso para **"Cualquier persona"** y copie la URL generada.
4. Pegue esa URL en el archivo `config.js` dentro de `GOOGLE_SHEETS_URL`.
