import nodemailer from 'nodemailer';

export const prerender = false;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

// Límite simple en memoria: 5 envíos por IP cada 10 minutos.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const clean = (v, n) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, n);

export async function POST({ request, clientAddress }) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || clientAddress || 'x';
  if (limited(ip)) return json({ ok: false, error: 'limite' }, 429);

  const f = await request.formData();
  if (f.get('web')) return json({ ok: true }); // honeypot

  const nombre = clean(f.get('nombre'), 100);
  const empresa = clean(f.get('empresa'), 100);
  const correo = clean(f.get('correo'), 120);
  const telefono = clean(f.get('telefono'), 30);
  const servicio = clean(f.get('servicio'), 80);
  const mensaje = String(f.get('mensaje') ?? '').trim().slice(0, 2000);
  if (!nombre || !mensaje || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) || !f.get('acepto')) {
    return json({ ok: false, error: 'datos' }, 400);
  }

  const { SMTP_HOST, SMTP_PORT = '465', SMTP_USER, SMTP_PASS, MAIL_TO, MAIL_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO) {
    console.error('contacto: faltan variables SMTP_HOST, SMTP_USER, SMTP_PASS o MAIL_TO');
    return json({ ok: false, error: 'config' }, 500);
  }

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transport.sendMail({
      from: MAIL_FROM || SMTP_USER,
      to: MAIL_TO,
      replyTo: correo,
      subject: `Nueva solicitud web: ${servicio}`,
      text: `Nombre: ${nombre}\nEmpresa: ${empresa}\nCorreo: ${correo}\nTeléfono: ${telefono}\nServicio: ${servicio}\n\n${mensaje}\n`,
    });
    return json({ ok: true });
  } catch (e) {
    console.error('contacto: error SMTP', e?.message);
    return json({ ok: false, error: 'envio' }, 500);
  }
}
