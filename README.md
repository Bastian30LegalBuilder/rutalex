# RutaLex

Prototipo MVP de trazabilidad de expedientes físicos para tribunales.

## Qué hace

- Tablero de expedientes con alertas de estancamiento.
- Búsqueda por número, referencia, tomo o código de inventario.
- Detalle con ubicación, responsable, estado, tiempo en estado e historial de custodia.
- Registro de movimientos entre áreas.
- Registro de nuevos expedientes con código de inventario.
- Vista Tribunal y Vista Abogado limitada.
- Asistente de siguiente paso con respaldo por reglas; en producción se conectará a una cascada de modelos gratuitos por OpenRouter desde el servidor.

## Cómo probarlo

Abre `index.html` en el navegador. Los datos de demostración son ficticios y los cambios se guardan en el navegador con `localStorage`.

## Ruta a producción

1. Subir esta carpeta a GitHub.
2. Importar el repositorio en Vercel y desplegar.
3. Crear Supabase para persistencia real, autenticación y políticas RLS por usuario/área.
4. Guardar llaves solo en variables de entorno del servidor. Nunca en el código ni en variables públicas `VITE_`.
5. Conectar OpenRouter desde una función de servidor con cascada de modelos gratuitos y respaldo por reglas.
6. Imprimir códigos QR para carátulas; RFID queda como visión futura.

## Aviso

La Vista Abogado es informativa. No sustituye la lista de acuerdos oficial ni la notificación formal.
