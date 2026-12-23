# Vidrio Líquido — memoria permanente

Dashboard personal de Cynthia (Quehaceres + Finanzas). **Nada que ver con CM BrandOS
ni con el panel de repuestos.**

> Este repo es **público**: acá no van datos personales, de salud ni la clave de Finanzas.

## Dispositivo

- **iPhone 14 Pro Max, Safari.** Descargar Chrome en el iPhone no cambia nada: usa el mismo motor.
- **Claude in Chrome no existe para iPhone, Safari ni Android.** Es solo de Chrome de escritorio.
- En iOS, "Agregar a Inicio" de un sitio común crea una app con almacenamiento propio: al borrar
  el ícono se borran sus datos. Safari también puede borrar lo de un sitio que no se visita.
  Por eso el uso diario es el **artifact**, que guarda en la cuenta de Claude.

## Reglas de trabajo

- **Si un mensaje trae varias preguntas o tareas, responder TODAS y CADA UNA**, también las laterales.
- Español rioplatense, directo, sin preámbulos ni cierres de cortesía.
- Avisar cuándo conviene un modelo más liviano (Haiku) o uno mayor, y cuándo el hilo se pone pesado.
- **Borrar es decisión de Cynthia, siempre.** Nunca devolver una tarea que ya sacó.
- No pisar los `dia`, `fecha` ni `prioridad` puestos desde el teléfono.
- PR listo para revisar (no draft). Merge propio, sin preguntar, con el deploy de Vercel en verde.
  Después se publica el artifact.
- Probar en Chromium a 390 px con toques reales (`tap()`).

## Dónde vive

- **Copia de uso diario — artifact:** https://claude.ai/artifact/Pi9gCVDFp6r8ZMV5sHr185
  Base propia: documento `quehaceres/lista` con tareas, plan, días, compras, pagos, movimientos
  y categorías. Antes de escribir ahí, leer la versión actual: el teléfono pudo haber guardado.
- **Sitio (Vercel):** https://dashboards-plantillas.vercel.app/finanzas/ — mismo código, pero guarda
  solo en ese navegador (claves `vl_*_v1`). **No se habla con el artifact.** No es para uso diario.
- **Fuente de verdad del código:** `src.html`.
- **Build:** `python3 tools/build_finanzas.py` genera `public/finanzas/` y `full.html` (el del artifact).
  Imprime la cantidad de funciones: **74** hoy. Si baja, se rompió algo.

## Datos

- **El artifact es la única copia de uso diario.** Guarda solo en la base de la cuenta de Claude, sin
  botones de copiar ni pegar. Cualquier dato que cargue Claude va directo a `quehaceres/lista`
  (merge con `ifVersion` leído antes de escribir).
- El sitio de Vercel guarda solo en ese navegador. No es para uso diario.

## Nunca

- `prompt`, `alert` ni `confirm`: adentro de Claude están bloqueados sin avisar.
  Usar `abrirAviso`, `avisar` o `confirmar`.
- Cortar `src.html` por índices (`s[:ini] + s[fin:]`). Siempre reemplazo por coincidencia exacta,
  y verificar con `grep -c` que no desapareció ninguna función.
- Escribir en la base antes del primer `onSnapshot`: pisaría los datos reales con la lista de arranque.
