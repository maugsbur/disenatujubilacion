# Extiende tu Vitalidad — contexto del proyecto

**Nombre nuevo desde el 02/12/2026: Extiende tu Vitalidad**, en
`extiendetuvitalidad.com`. Antes se llamó Diseña tu Jubilación y vivió en
`disenatujubilacion.com`, que sigue conectado y redirige al nuevo con un 301
(`functions/_middleware.js`, salvo `/api/` y `/assets/pdfs/`). El proyecto
de Cloudflare Pages, el repo y el remitente de Brevo conservan el nombre
viejo hasta que el equipo los cambie. Desde el 05/12/2026 ya son nuevos:
Instagram `@extiendetuvitalidad`, el correo `contacto@extiendetuvitalidad.com`
(reenvío de Cloudflare) y el Calendly `calendly.com/extiende-tu-vitalidad/45min`.

Sitio de captación para un programa de acompañamiento de 3 meses de
coaching de longevidad: **un futuro con energía, autonomía y propósito**.
Público: profesionales senior y líderes exitosos (55 a 65), con la plata
resuelta y trabajólicos, cuya identidad está anclada al trabajo. **Desde el
05/12/2026 no se habla de jubilación ni de retiro** en el copy visible: el
público no piensa en eso y lo evita (regla en *✍️ Cómo escribimos*). Chile y Latinoamérica, ticket
USD 1.000, ingreso continuo sin cohortes.

**El sitio no es el funnel — Instagram lo es.** El sitio cumple tres
trabajos: convertir atención en un correo identificado, hacer creíble el
programa, y calificar y armar la llamada de evaluación de Margarita
(Calendly, 45 min). Todo lo que no sirva a uno de esos tres es ruido.

## Quiénes

| | Rol | Dónde |
|---|---|---|
| **Nicole** | Terapeuta ocupacional, magíster en Gerontología, docencia e investigación. Conduce sesiones. Punto de contacto para derechos de datos | Viña del Mar, Chile |
| **Marcel** | Ingeniero y coach, background en ciencias y computación. Metodologías en sector privado, ONGs y la ONU. Lleva lo técnico | Dinamarca |
| **Margarita** | Edición y ventas. Contactos por Instagram y la llamada de evaluación. El Calendly es suyo | Dinamarca |

Dos de tres están en la UE: la pregunta de si aplica GDPR está abierta y
anotada para el abogado. No la des por resuelta en ninguna dirección.

## Dónde vive cada cosa

**Todo se documenta en Notion y se revisa *just in time*** *(Marcel,
23/09/2026)*. Notion es la fuente de las reglas de texto (*✍️ Cómo
escribimos*), las reglas visuales (*🎨 Cómo diseñamos*), el diseño del
programa (*Programa vigente*) y lo pendiente (*Tareas DTJ*). Este repo guarda
solo lo pegado al código, más una copia de las reglas de texto. El mapa
completo, con qué va en Notion, en las Instrucciones, la Memoria y el
Contexto del proyecto de claude.ai: [`specs/proyecto-claude.md`](specs/proyecto-claude.md).

Lo pendiente del sitio y de las guías también va en **Tareas DTJ**, no en
`PLAN.md`, que queda como bitácora de lo hecho.

**Siempre, en cualquier sesión** *(Marcel, 28/09/2026)*: todo lo que sirva a
futuro (decisiones, criterios, aprendizajes y su porqué) se documenta en su
página de Notion en la misma sesión, sin esperar a que lo pidan; toda tarea que
aparezca, de Claude o del equipo, se crea en Tareas DTJ con su Turno (revisando
antes que no exista), con Description, Contexto, Definition of Done y Primera
acción si tiene varios pasos; al pasar una tarjeta a "Espera al equipo" se
deja arriba un bloque "👉 Qué necesito del equipo" (qué hace cada persona y
dónde, cómo quedaron sus comentarios y, como un paso más con nombre, qué
preguntas de la tarjeta tiene que responder) y cada comentario se responde justo
debajo de él; las tarjetas nuevas que crea el equipo sin todas sus partes
se completan con lo que se sepa, dejando en Preguntas lo que no *(Marcel,
30/09/2026)*; y al cerrar se dice qué quedó documentado y qué tareas se
crearon. El detalle está en *🤝 Flujo de trabajo con Claude*.

## Idioma y tono

- **Todo en español**, incluidos código, comentarios y documentación. Nicole
  y Margarita leen estos documentos y no son desarrolladoras.
- Principio operativo: *"Con intención y no por inercia."* Hablamos como
  expertos: le decimos a la persona qué hacer, con su porqué, como un camino
  y no un menú de opciones. Tomarlo o no es su decisión *(24/09/2026)*.
- Se señala toda afirmación sin respaldo, incluidas las propias.

### Cómo se escribe el copy

**Antes de escribir cualquier texto visible** (guías, sitio, correos): trae
la página de Notion *✍️ Cómo escribimos*
(`3d423cb6e7af818f85a6d216c1b6a459`) y compárala con
[`specs/voz.md`](specs/voz.md). Si difieren, actualiza la copia, anota la
fecha de sincronización en su encabezado y haz commit. Si Notion no
responde, escribe con la copia y avísalo. **`specs/voz.md` no se edita a
mano**: las reglas se escriben en Notion.

Lo esencial, para no equivocarse sin abrirla:

- **Sin "jubilación", "jubilar" ni "retiro"** en el copy visible (desde el
  05/12/2026). Se habla de los años que vienen, con energía, autonomía y
  propósito. Las citas textuales de participantes no se tocan.
- Presente y futuro, nunca pasado.
- **Ninguna metáfora sin explicar**, **sin absolutos** y **sin rayas (—)**.
- **Ni tono motivacional ni urgencia fabricada.** La urgencia y el miedo se
  usan solo si son reales, con su dato. Toda pérdida se nombra junto con su
  salida.
- Datos fijos: **3 meses** (nunca "13 semanas", ni interna ni externamente),
  **unas 3 horas por semana** en total (bajó de 4 el 14/12/2026), **llamada de evaluación**, **Cuatro
  Desgastes**, **acción** para lo que se ejecuta una vez, y quienes dan
  testimonio son **"participante del programa piloto"**.
- Testimonios: solo citas verificables en Notion. Las citas de Silvia que
  circulan en el calendario de Instagram ("toda la vida me dediqué a otros",
  "el propósito me pegó fuerte") no están en su transcripción; la única
  verificada es la de Extractos (0:23).

**Cuando llegue una corrección de estilo o de diseño**, la regla se escribe
de inmediato **en Notion**, desde la intención detrás del cambio y no desde
el cambio puntual. Si esa intención no es evidente, se pregunta antes: una
regla mal generalizada se aplica donde no correspondía. Después se
sincroniza la copia del repo.

Las reglas visuales están en Notion (*🎨 Cómo diseñamos*,
`3d523cb6e7af81f9a703eb234cce4a22`). [`specs/diseno.md`](specs/diseno.md)
guarda solo cómo están implementadas en el CSS.

## Arquitectura

```
site/              → lo que Cloudflare Pages publica (output dir = "site")
  index.html          landing
  autodiagnostico/    única página interactiva: 25 preguntas + resultado, una sola página que cambia de vista
  plan/ hablar/ carlos/ pilares/  páginas de captura de las guías PDF
  privacidad/
  assets/pdfs/        los PDF de las guías, en rutas aleatorias, sin enlazar (Brevo los baja por URL)
  _redirects _headers
functions/api/submit.js  → Pages Function: valida, limita por IP (KV), honeypot, llama a Brevo, reenvía a Apps Script
apps-script/       → Web App atado a la planilla "DTJ · Personas": escribe en Sheets, cola de reintento de correo, derechos ARCO
lead-magnets/      → fuentes de los PDF (editar los .py, NO los .html). Cada guía
                     tiene versión breve de 2 páginas (build_breves.py, la que se
                     adjunta al correo) y versión completa de 8 (build_*.py, se
                     entrega a mano a quien pide más)
brevo/             → plantillas de correo y guía de configuración
specs/             → contratos y decisiones de comportamiento. Leer antes de tocar el pipeline
```

Flujo de un envío: navegador → `/api/submit` (Worker) → Brevo (correo) →
Apps Script (Sheets). Si Brevo falla, el Worker le pasa a Apps Script el
cuerpo exacto que iba a mandar, y la cola de `CorreoPendiente.gs` lo
reintenta cada 30 min.

## ⚠️ Restricciones de plataforma — cada una costó caro descubrirla

**Cloudflare Pages ignora las variables de texto plano del dashboard cuando
existe `wrangler.toml`.** Solo respeta ahí las marcadas como **Secret**. Las
no secretas van en `wrangler.toml` § `[vars]`. Esto costó una sesión completa
de diagnóstico; el síntoma es `config_del_worker_incompleta` con todo
aparentemente bien configurado. (El repo `jubilarme-landing-hijos` ya lo
tenía documentado en sus Known Gotchas.)

**Agregar o cambiar un Secret en el dashboard de Cloudflare Pages no se
aplica solo.** Pasó dos veces con `POSTHOG_PROJECT_TOKEN` y `POSTHOG_HOST`:
`/api/config` seguía devolviendo el valor viejo (o `{}`) hasta forzar un
deploy nuevo (basta un commit vacío y push). No hace falta reconstruir
nada — es solo que Pages Functions no relee las variables de un deployment
ya publicado.

**Apps Script Web Apps no pueden leer headers HTTP personalizados.** No
existe `e.headers`. El token compartido viaja **dentro del cuerpo JSON**,
nunca como `Authorization`.

**Un POST a un Web App de Apps Script devuelve 302** hacia
`script.googleusercontent.com`. Con `curl` hace falta `-L`. Y si `doPost`
lanza una excepción sin capturar, Google responde con una **página de error
de Drive** (en el idioma de la cuenta), no con un error del script — por eso
`doPost` está envuelto en try/catch. Sin eso, cualquier bug parece un
problema de permisos.

**`clasp create --type sheets --parentId <ID>` ignora el `parentId`.**
Confirmado leyendo el código de clasp 3.x: con `--type` definido siempre
crea una planilla nueva. Atar un script a una planilla existente **solo se
puede desde Extensiones → Apps Script en Sheets**; después se conecta con
`clasp clone <scriptId>`, nunca con `create`.

**clasp 3.x renombró comandos.** `create`, `push` y `status` siguen por
alias; `clasp open` ya no existe — ahora es `clasp open-script`.

**Brevo rechaza `params: {}`** con `"params is blank"`. Las guías sin
parámetros dinámicos omiten el campo entero en vez de mandarlo vacío.

**wkhtmltopdf fuerza un viewport de 1024 px** y aplica smart-shrinking que no
se puede desactivar. Los fuentes están en mm/pt y hay que convertirlos a px
tomando **210 mm ≡ 1024 px** antes de renderizar, o el contenido sale al 77%.
La función `to_px()` de `build_common.py` lo hace.

**wkhtmltopdf convierte a imagen cualquier texto con `opacity`.** El
párrafo sale rasterizado y se ve pixelado en el PDF, sin ningún error. Por
eso en `lead-magnets/` no se usa `opacity` (ni `rgba()`) en texto: los
grises son colores sólidos ya mezclados contra su fondo. Para comprobarlo,
un PDF sano no tiene ningún `/XObject` de tipo `/Image`.

**El "Enviar como" de Gmail muere en enero de 2027.** Google lo restringe
durante 2026. Las tres cuentas del equipo dependen de él hoy para escribir
desde `contacto@disenatujubilacion.com`. Por eso el correo transaccional va
por Brevo y no por Gmail. Hay que resolverlo antes de esa fecha.

**Un dominio de Cloudflare Pages agregado por API queda en "CNAME record not
set"** aunque la zona esté en la misma cuenta: la API no crea el registro DNS,
y el token de `wrangler login` solo lee zonas. Lo crea una persona del equipo
en el dashboard (DNS → CNAME `@` y `www` → `disenatujubilacion.pages.dev`,
con proxy). Pasó con `extiendetuvitalidad.com` el 02/12/2026.

**"El sitio está caído" puede ser la red de quien mira, no el sitio.** El
13/12/2026 `extiendetuvitalidad.com` no cargaba desde una conexión en España,
pero respondía 200 pidiéndolo a otra IP de Cloudflare (`curl --resolve
extiendetuvitalidad.com:443:188.114.98.0 https://extiendetuvitalidad.com/`).
Lo que fallaba era el rango `188.114.96.0/23`, que Cloudflare le asigna al
dominio: algunas operadoras españolas bloquean IPs de Cloudflare durante los
partidos de fútbol por orden judicial. Antes de tocar nada, prueba así y desde
otra red (datos del celular).

**Un despliegue de Apps Script no se actualiza solo al hacer `clasp push`.**
Hay que ir a Implementar → Gestionar implementaciones → Nueva versión. Y
transferir la propiedad del archivo **no** cambia el "Ejecutar como" de un
despliegue ya publicado.

## Cómo verificar cambios

No hay arnés de tests. Lo que caza bugs de verdad acá es `curl` contra
producción, porque el riesgo vive en integraciones de terceros:

```bash
curl -s -X POST https://extiendetuvitalidad.com/api/submit \
  -H 'Content-Type: application/json' \
  -d '{"email":"prueba@ejemplo.com","guia":"DOMINO","totales":{...}}'
```

Ojo: el límite por IP es de **6 envíos cada 60 segundos** — un script que
sondee más rápido se auto-bloquea y el `429` se confunde fácil con otra
falla. Usa correos de prueba distintos en cada intento; las filas se
acumulan y es fácil terminar leyendo una vieja.

Después de probar, limpia con el menú **DTJ · Privacidad → Eliminar por
correo** en la planilla de Personas.

## Convenciones

- **Sin build step.** HTML, CSS y JS a mano. Es una virtud en tráfico móvil
  de Instagram, no una deuda.
- Mobile-first siempre: la mayoría del tráfico llega del navegador embebido
  de Instagram. Objetivos de toque ≥48px.
- Nada de SEO ni contenido: nadie llega por Google, y las guías están en
  `noindex` a propósito.
- Secretos solo en el dashboard de Cloudflare como Secret o en las
  propiedades del script de Apps Script. Nunca en el repo.

## Antes de tocar el pipeline

Lee `specs/`. El contrato de datos cruza cuatro codebases en dos lenguajes
y ya causó dos bugs por desajuste. Si vas a cambiar comportamiento, escribe
primero qué debe pasar y qué restricción descubriste.
