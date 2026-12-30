/**
 * TAG Invers — Receptor del formulario de contacto (Google Apps Script)
 *
 * Qué hace:
 * 1. Recibe el envío del formulario de https://taginvers.com/contacto/
 * 2. Envía la consulta directamente a taginvers@gmail.com (con Reply-To al remitente)
 * 3. Envía un correo automático de confirmación DESDE taginvers@gmail.com al remitente
 *
 * Cómo activarlo (2 minutos, una sola vez):
 * 1. Inicia sesión en Google con la cuenta taginvers@gmail.com.
 * 2. Abre https://script.google.com/ y pulsa "Nuevo proyecto".
 * 3. Borra el código de ejemplo, pega todo este archivo y guarda (Ctrl+S).
 * 4. Pulsa "Implementar" -> "Nueva implementación".
 *    - Tipo: "Aplicación web"
 *    - Ejecutar como: "Yo (taginvers@gmail.com)"
 *    - Quién tiene acceso: "Cualquier persona"
 * 5. Autoriza los permisos de Gmail cuando Google te lo pida.
 * 6. Copia la URL de la aplicación web (termina en /exec) y pégala en
 *    FORM_ENDPOINT dentro de src/pages/contacto.astro (o envíasela al asistente).
 */

const RECIPIENT_EMAIL = 'taginvers@gmail.com';
const SENDER_NAME = 'TAG Invers';

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '';
    const data = raw ? JSON.parse(raw) : (e && e.parameter ? e.parameter : {});

    // Honeypot anti-spam: si viene relleno, ignorar silenciosamente
    if (data._gotcha && String(data._gotcha).trim() !== '') {
      return jsonResponse({ ok: true });
    }

    const perfil = clean(data.perfil) || 'Inversor';
    const nombre = clean(data.nombre);
    const email = clean(data.email);
    const telefono = clean(data.telefono) || 'No indicado';
    const referencia = clean(data.referencia);
    const tipoActivo = clean(data.tipo_activo);
    const zonaGeneral = clean(data.zona_general);
    const mensaje = clean(data.mensaje);

    if (!nombre || !email || !mensaje || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ ok: false, error: 'Datos obligatorios incompletos o correo no válido.' });
    }

    // 1. Correo interno para TAG Invers
    const internalSubject = `[TAG Invers] Nueva consulta (${perfil}) — ${nombre}`;
    const detailLines = [
      `Perfil: ${perfil}`,
      `Nombre y apellidos: ${nombre}`,
      `Correo electrónico: ${email}`,
      `Teléfono: ${telefono}`,
    ];

    if (perfil === 'Inversor' && referencia) {
      detailLines.push(`Referencia de oportunidad: ${referencia}`);
    }
    if (perfil === 'Propietario') {
      if (tipoActivo) detailLines.push(`Tipología general: ${tipoActivo}`);
      if (zonaGeneral) detailLines.push(`Zona general: ${zonaGeneral}`);
    }

    const internalBody = [
      'Se ha recibido una nueva consulta desde el formulario confidencial de taginvers.com:',
      '',
      ...detailLines,
      '',
      'Mensaje:',
      mensaje,
      '',
      '---',
      'Puede responder directamente a este correo para contestar al interesado.',
    ].join('\n');

    GmailApp.sendEmail(RECIPIENT_EMAIL, internalSubject, internalBody, {
      name: SENDER_NAME,
      replyTo: email,
    });

    // 2. Acuse de recibo automático al remitente desde taginvers@gmail.com
    const replySubject = 'Hemos recibido su consulta — TAG Invers';
    const replyBody = [
      `Estimado/a ${nombre},`,
      '',
      'Le confirmamos que hemos recibido correctamente su consulta a través del formulario de contacto de TAG Invers.',
      '',
      'Nuestro equipo revisará su mensaje con absoluta discreción y se pondrá en contacto con usted lo antes posible.',
      '',
      'Si lo desea, también puede comunicarse directamente con nosotros:',
      '- Correo: taginvers@gmail.com',
      '- Teléfono: +34 625 697 376',
      '',
      'Atentamente,',
      'TAG Invers',
      'https://taginvers.com/',
    ].join('\n');

    GmailApp.sendEmail(email, replySubject, replyBody, {
      name: SENDER_NAME,
      replyTo: RECIPIENT_EMAIL,
    });

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: 'Error interno al procesar la consulta.' });
  }
}

function clean(value) {
  return value ? String(value).trim().slice(0, 4000) : '';
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
