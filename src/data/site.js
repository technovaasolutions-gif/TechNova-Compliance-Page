export const site = {
  name: 'TechNova Compliance',
  legal: 'TechNovaSolutions SpA',
  phone: '+56 9 9278 0185',
  phoneRaw: '56992780185',
  emails: ['Alexis.marin@technovacompliance.com', import.meta.env.PUBLIC_CONTACT_EMAIL_2].filter(Boolean),
  zones: ['Calama', 'Antofagasta'],
  whatsapp(msg = 'Hola, quiero cotizar un servicio de TechNova Compliance.') {
    return `https://wa.me/56992780185?text=${encodeURIComponent(msg)}`;
  },
};

export const services = [
  { slug: 'soporte-ti', icon: '🛠️', title: 'Soporte TI', text: 'Soporte remoto y presencial con resolución de incidentes para que tu equipo no se detenga.', who: 'Empresas y personas con equipos y redes en operación.' },
  { slug: 'mantenimiento', icon: '💻', title: 'Mantenimiento de equipos', text: 'Mantenimiento preventivo y correctivo de computadores, notebooks e impresoras.', who: 'Oficinas, instituciones y hogares.' },
  { slug: 'impresion-administrada', icon: '🖨️', title: 'Impresión administrada', text: 'Arriendo, mantenimiento y gestión de impresión con costos previsibles.', who: 'Empresas que imprimen a diario.' },
  { slug: 'desarrollo-web', icon: '🌐', title: 'Desarrollo web', text: 'Páginas corporativas, e-commerce y portales a la medida de tu negocio.', who: 'Negocios que quieren vender o dar confianza en línea.' },
  { slug: 'desarrollo-software', icon: '⚙️', title: 'Desarrollo de software', text: 'Aplicaciones, plataformas y sistemas personalizados para tu operación.', who: 'Empresas con procesos que necesitan digitalizarse.' },
  { slug: 'analisis-datos', icon: '📊', title: 'Análisis de datos', text: 'Dashboards, indicadores y automatización de reportes para decidir con información.', who: 'Gerencias y áreas que hoy arman reportes a mano.' },
  { slug: 'gestion-ti', icon: '🗂️', title: 'Gestión TI', text: 'Mesa de ayuda, control de activos y asesoría tecnológica.', who: 'Organizaciones sin área informática propia.' },
  { slug: 'servicios-recurrentes', icon: '🔄', title: 'Servicios recurrentes', text: 'Mantenimiento web y externalización TI mediante suscripción mensual.', who: 'Quienes buscan un socio TI permanente.' },
];

// Sin precios: se completan cuando los socios los definan.
export const plans = [
  { name: 'Web Activa', tag: 'Mantenimiento web', items: ['Actualizaciones y respaldos', 'Monitoreo de disponibilidad', 'Cambios menores de contenido', 'Informe periódico'] },
  { name: 'TI Esencial', tag: 'Externalización TI', featured: true, items: ['Mesa de ayuda', 'Soporte remoto', 'Inventario de activos', 'Visitas presenciales según plan'] },
  { name: 'TI Integral', tag: 'Externalización TI avanzada', items: ['Todo lo de TI Esencial', 'Mantenimiento preventivo programado', 'Gestión de impresión', 'Asesoría y reportes de gestión'] },
];
