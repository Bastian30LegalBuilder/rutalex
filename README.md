# RutaLex

**Ningún expediente físico perdido dentro del tribunal.**

RutaLex es una aplicación de trazabilidad e inventario de expedientes físicos para tribunales: dónde está cada tomo, quién lo tiene, desde cuándo, su historial de custodia y el siguiente paso. QR hoy, RFID mañana.

Demo pública: https://rutalex-three.vercel.app/

> "Justicia pronta, completa e imparcial" — Artículo 17 constitucional. RutaLex ayuda a que el tribunal sea expedito en la práctica: menos tiempo buscando expedientes, más tiempo acordando y resolviendo.

## El problema

En los tribunales, los expedientes físicos se mueven entre firma, lista de acuerdos, actuaría, secretarías, audiencias, presidencia y archivo. El control suele vivir en Excel, relaciones manuales y memoria del personal. Resultado: tiempo perdido buscando tomos, préstamos sin fecha de regreso, acuerdos publicados sin firmar y notificaciones que se atrasan.

Durante el hackathon, personal que trabaja con expedientes validó un segundo dolor: la información está fragmentada en varios registros y actualizarla es manual. Pidieron vistas separadas (por año, autoridad demandada y acto impugnado) sin duplicar el registro.

## La solución

- **Fuente única de verdad:** un solo registro por expediente; las vistas General, Préstamos, ISSSTESON 2026 y Alertas se actualizan al mismo tiempo.
- **Identificación por color del tribunal piloto:** blanco = Servicio Civil, azul = Administrativo, verde menta = Fiscal estatal/municipal. Fondo oscuro para cuidar la vista.
- **Custodia completa:** ubicación, responsable, estado operativo, tiempo en estado, fecha de préstamo e historial de movimientos.
- **Alertas de estancamiento** por tiempo en firma, actuaría, proyectos y préstamos.
- **Filtros combinables:** estado, tipo, año, autoridad demandada y acto impugnado.
- **Vista Tribunal y Vista Abogado:** el abogado solo ve etapa pública, último hito y siguiente paso general. Nunca ubicación física, responsable interno, préstamos ni búsqueda interna. La vista es informativa y no sustituye la lista de acuerdos oficial ni la notificación formal.
- **IA de siguiente paso:** pega la nota del auto y la IA propone estado, área, siguiente paso y riesgo procesal. La persona confirma antes de guardar. Corre en el servidor con cascada de modelos gratuitos de OpenRouter y respaldo por reglas si la IA no responde.

## Seguridad

- Datos de demostración ficticios.
- La llave de OpenRouter vive solo en variables de entorno secretas del servidor (Vercel). Nunca en el código ni en el repositorio público.
- Presupuesto de OpenRouter en $0.00 y solo modelos gratuitos.

## Ruta a producción

1. Piloto en un área del tribunal con códigos QR en carátulas y anaqueles/bines numerados.
2. Supabase/PostgreSQL con autenticación y políticas RLS por usuario y área.
3. Métricas de tiempo de localización, expedientes estancados y préstamos vencidos.
4. Escaneo QR con celular; RFID como visión futura para inventario rápido con lector.
5. Réplica a otras salas, tribunales y juzgados.

## Cómo probarlo

Abre la demo pública o `index.html` en el navegador. Los cambios de la demo se guardan en el navegador con `localStorage`.
