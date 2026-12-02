/**
 * Redirección al dominio nuevo (Extiende tu Vitalidad, 02/12/2026).
 *
 * El sitio se llamó Diseña tu Jubilación y vivió en disenatujubilacion.com.
 * Ese dominio sigue conectado al proyecto para que no se rompan los enlaces
 * que ya circulan (bio y publicaciones de Instagram, PDF ya enviados): toda
 * visita a él, o a www del nuevo, se manda con un 301 a la misma ruta en
 * extiendetuvitalidad.com.
 *
 * Dos excepciones, que se sirven igual en cualquier dominio:
 * - /api/: un envío del formulario desde una pestaña abierta antes del
 *   cambio no puede seguir un 301 sin perder el cuerpo del POST.
 * - /assets/pdfs/: la cola de reintento de Apps Script guarda el cuerpo
 *   exacto que iba a Brevo, con la URL vieja del PDF adjunto.
 *
 * Los dominios *.pages.dev (vistas previas de cada rama) no se tocan.
 */
const DOMINIO = 'extiendetuvitalidad.com';
const REDIRIGIR = new Set([
  'disenatujubilacion.com',
  'www.disenatujubilacion.com',
  'www.extiendetuvitalidad.com'
]);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (
    REDIRIGIR.has(url.hostname) &&
    !url.pathname.startsWith('/api/') &&
    !url.pathname.startsWith('/assets/pdfs/')
  ) {
    return Response.redirect('https://' + DOMINIO + url.pathname + url.search, 301);
  }
  return context.next();
}
