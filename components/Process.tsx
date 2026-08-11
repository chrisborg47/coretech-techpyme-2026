const steps = [
  {
    title: "Diagnóstico",
    text: "Analizamos la infraestructura actual.",
  },
  {
    title: "Diseño",
    text: "Proponemos una solución adaptada al negocio.",
  },
  {
    title: "Implementación",
    text: "Instalamos y configuramos los equipos.",
  },
  {
    title: "Organización",
    text: "Documentamos la red y sus dispositivos.",
  },
  {
    title: "Mantenimiento",
    text: "Revisamos periódicamente la infraestructura.",
  },
];

export function Process() {
  return (
    <section className="section process-section section-anchor" id="solucion">
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Cómo trabaja CORETECH</p>
          <h2>Un proceso claro para ordenar la infraestructura</h2>
        </div>

        <ol className="process-list">
          {steps.map((step, index) => (
            <li className="process-step" key={step.title}>
              <span className="step-number" aria-label={`Paso ${index + 1}`}>
                {index + 1}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
