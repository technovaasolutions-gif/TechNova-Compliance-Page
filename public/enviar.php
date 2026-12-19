<?php
// Recibe el formulario de contacto y lo envía por correo (Hostinger soporta mail() de PHP).
// Destinatarios adicionales: crear config.php junto a este archivo (NO se sube a git) con:
//   <?php $EXTRA_TO = 'otro@correo.com';
header('Content-Type: application/json; charset=utf-8');
function fail($c, $m) { http_response_code($c); echo json_encode(['ok' => false, 'error' => $m]); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail(405, 'metodo');
if (!empty($_POST['web'])) { echo json_encode(['ok' => true]); exit; } // honeypot
$EXTRA_TO = '';
if (is_file(__DIR__ . '/config.php')) require __DIR__ . '/config.php';
$clean = fn($k, $n) => trim(preg_replace('/[\r\n]+/', ' ', mb_substr((string)($_POST[$k] ?? ''), 0, $n)));
$nombre = $clean('nombre', 100); $empresa = $clean('empresa', 100);
$correo = $clean('correo', 120); $tel = $clean('telefono', 30);
$serv = $clean('servicio', 80);
$msg = mb_substr(trim((string)($_POST['mensaje'] ?? '')), 0, 2000);
if ($nombre === '' || $msg === '' || !filter_var($correo, FILTER_VALIDATE_EMAIL) || empty($_POST['acepto'])) fail(400, 'datos');
$to = 'Alexis.marin@technovacompliance.com';
if ($EXTRA_TO && filter_var($EXTRA_TO, FILTER_VALIDATE_EMAIL)) $to .= ', ' . $EXTRA_TO;
$subject = '=?UTF-8?B?' . base64_encode("Nueva solicitud web: $serv") . '?=';
$body = "Nombre: $nombre\nEmpresa: $empresa\nCorreo: $correo\nTeléfono: $tel\nServicio: $serv\n\n$msg\n";
$headers = "From: TechNova Web <noreply@technovacompliance.com>\r\nReply-To: $correo\r\nContent-Type: text/plain; charset=UTF-8\r\n";
if (!mail($to, $subject, $body, $headers)) fail(500, 'envio');
echo json_encode(['ok' => true]);
