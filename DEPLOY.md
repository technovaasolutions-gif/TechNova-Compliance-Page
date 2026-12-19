# Despliegue en Hostinger

El sitio es estático (Astro) más un script PHP para el formulario. Funciona en hosting compartido de Hostinger.

## 1. Generar el paquete
```bash
npm install
./scripts/package-deploy.sh
```
Crea `technova-site.zip` con el contenido de `dist/`.

## 2. Subir
1. hPanel → Sitios web → tu dominio → **Administrador de archivos**.
2. Entra a `public_html`, borra el contenido de ejemplo (por ejemplo `default.php`).
3. Sube `technova-site.zip` y usa **Extraer** dentro de `public_html`.
4. Comprueba que `.htaccess` y `enviar.php` quedaron en la raíz (activa "mostrar archivos ocultos").

## 3. Dominio y HTTPS
- Dominio: apunta `technovacompliance.com` al hosting (hPanel → Dominios).
- SSL: hPanel → Seguridad → SSL, instalar y activar. El `.htaccess` ya redirige HTTP a HTTPS.

## 4. Correo del formulario
1. Crea en hPanel el buzón `noreply@technovacompliance.com` (el formulario envía desde ahí; mejora la entrega).
2. Para recibir también en un segundo correo, crea `public_html/config.php`:
   ```php
   <?php $EXTRA_TO = 'segundo@correo.com';
   ```
3. Para mostrar ese segundo correo en el sitio, define `PUBLIC_CONTACT_EMAIL_2` antes de generar el paquete:
   ```bash
   PUBLIC_CONTACT_EMAIL_2=segundo@correo.com ./scripts/package-deploy.sh
   ```
4. En SPF/DKIM del dominio (hPanel → Correo) deja los registros activos para que no caigan en spam.

## 5. Verificación posterior
- [ ] https://technovacompliance.com/ carga con candado y `www` redirige.
- [ ] Todas las páginas abren y `/ruta-inexistente/` muestra la 404.
- [ ] Enviar el formulario: llega a los correos (revisar spam).
- [ ] Botón de WhatsApp abre el chat con el mensaje prellenado.
- [ ] `https://technovacompliance.com/enviar.php` por GET responde `{"ok":false,...}` y `/config.php` da 403.
- [ ] Registrar el sitio en Google Search Console y enviar `sitemap.xml`; crear ficha de Google Business Profile (Calama y Antofagasta).

## Cambios futuros
Edita el código, ejecuta `./scripts/package-deploy.sh` y vuelve a subir el zip.
