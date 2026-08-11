const services = [
  {
    label: "RJ",
    title: "Cableado estructurado",
    text: "RJ-45, RJ-11 y Wall Jacks.",
  },
  {
    label: "LAN",
    title: "Configuración de redes",
    text: "Diseño y organización de redes LAN/WLAN.",
  },
  {
    label: "SW",
    title: "Routers y switches",
    text: "Instalación y configuración de dispositivos.",
  },
  {
    label: "AP",
    title: "Access Points",
    text: "Mejora de cobertura y conectividad inalámbrica.",
  },
  {
    label: "FW",
    title: "Firewalls",
    text: "Configuración básica para proteger la red empresarial.",
  },
  {
    label: "IP",
    title: "Telefonía IP",
    text: "Configuración de teléfonos y comunicaciones IP.",
  },
  {
    label: "MT",
    title: "Mantenimiento preventivo",
    text: "Revisión periódica de la infraestructura.",
  },
  {
    label: "TI",
    title: "Asesoría tecnológica",
    text: "Recomendaciones de equipos, topologías y mejoras.",
  },
];

export function Services() {
  return (
    <section className="section section-anchor" id="servicios">
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Servicios</p>
          <h2>Soluciones para la infraestructura de tu empresa</h2>
        </div>

        <div className="card-grid services-grid">
          {services.map((service) => (
            <article className="info-card service-card" key={service.title}>
              <span className="card-icon" aria-hidden="true">
                {service.label}
              </span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
