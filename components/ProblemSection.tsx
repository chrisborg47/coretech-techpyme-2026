const problems = [
  {
    icon: "CAB",
    title: "Cableado desorganizado",
    text: "Conexiones difíciles de seguir y puntos sin identificación clara.",
  },
  {
    icon: "ID",
    title: "Equipos sin identificar",
    text: "Dispositivos conectados sin registro, ubicación o responsable visible.",
  },
  {
    icon: "ERR",
    title: "Fallas difíciles de localizar",
    text: "Cada interrupción toma más tiempo porque no existe documentación.",
  },
  {
    icon: "RED",
    title: "Dificultad para ampliar la red",
    text: "El crecimiento se vuelve lento cuando la topología no está planificada.",
  },
];

export function ProblemSection() {
  return (
    <section className="section problem-section">
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Problema</p>
          <h2>¿Tu infraestructura tecnológica creció sin planificación?</h2>
          <p>
            Muchas PYMEs agregan computadoras, routers, switches, impresoras y
            puntos de acceso conforme crecen, pero sin una estructura que
            facilite el mantenimiento.
          </p>
        </div>

        <div className="card-grid problem-grid">
          {problems.map((problem) => (
            <article className="info-card compact-card" key={problem.title}>
              <span className="card-icon" aria-hidden="true">
                {problem.icon}
              </span>
              <h3>{problem.title}</h3>
              <p>{problem.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
