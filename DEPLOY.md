# Despliegue en Hostinger (Web App + GitHub)

El sitio es Astro en modo servidor (Node). El formulario envía correos por SMTP desde `/api/contacto/`.

## 1. Crear la Web App
1. hPanel → **Sitios web → Agregar sitio web → Web App**.
2. Conecta tu cuenta de GitHub y elige el repositorio `TechNova-Compliance-Page`.
3. **Rama:** la que despliegas (normalmente `main`; hoy el código está en `claude/laughing-allen-m1esne`).
4. Configuración de compilación (verifica que Hostinger la detecte así):
   - Framework: Astro / Node.js (versión 20 o superior)
   - Install: `npm install`
   - Build: `npm run build`
   - Start: `npm run start`
   - El servidor escucha en el `PORT` que asigna Hostinger (el adaptador lo lee solo).

## 2. Variables de entorno (en la Web App)
Copia los nombres de `.env.example` y completa los valores:

| Variable | Valor |
|---|---|
| `SMTP_HOST` | `smtp.hostinger.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | buzón creado en hPanel, ej. `noreply@technovacompliance.com` |
| `SMTP_PASS` | contraseña de ese buzón |
| `MAIL_FROM` | `TechNova Web <noreply@technovacompliance.com>` |
| `MAIL_TO` | destinatarios separados por coma (ambos correos) |
| `CONTACT_EMAIL_2` | segundo correo a mostrar en el sitio (opcional) |

Nunca subas contraseñas a GitHub.

## 3. Dominio y SSL
Conecta `technovacompliance.com` a la Web App y activa SSL en hPanel. Hostinger redirige a HTTPS; si no, actívalo en la configuración del dominio.

## 4. Verificación
- [ ] El sitio carga con candado; todas las páginas abren y una ruta inexistente muestra 404.
- [ ] Enviar el formulario: llega a los correos de `MAIL_TO` (revisar spam). Si falla, mira los logs de la Web App: `contacto: ...` indica qué falta.
- [ ] Botón de WhatsApp abre el chat con mensaje prellenado.
- [ ] Registrar el sitio en Google Search Console y enviar `sitemap.xml`; crear ficha de Google Business Profile (Calama y Antofagasta).

## Desarrollo local
```bash
npm install
npm run dev      # http://localhost:4321
npm run build && npm run start
```

## Cambios futuros
Haz push a la rama conectada y Hostinger vuelve a desplegar.
