const before = [
  "Cableado sin identificar.",
  "Equipos conectados sin planificación.",
  "Fallas difíciles de localizar.",
  "Crecimiento desordenado.",
  "Poco conocimiento de la infraestructura.",
];

const after = [
  "Cableado organizado.",
  "Equipos identificados.",
  "Topología documentada.",
  "Mantenimiento más sencillo.",
  "Red preparada para crecer.",
];

export function BeforeAfter() {
  return (
    <section className="section before-after-section">
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">Antes y después</p>
          <h2>De una red improvisada a una infraestructura organizada</h2>
        </div>

        <div className="comparison-grid">
          <article className="comparison-card before-card">
            <div className="mini-diagram messy" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <h3>Antes</h3>
            <ul>
              {before.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="comparison-card after-card">
            <div className="mini-diagram organized" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <h3>Después con CORETECH</h3>
            <ul>
              {after.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
