export function Hero() {
  return (
    <section className="hero section-anchor" id="inicio">
      <div className="section-shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Expo TechPYME 2026</p>
          <h1>Tecnología organizada para que tu empresa siga creciendo.</h1>
          <p className="hero-lead">
            Diseñamos, organizamos y mantenemos infraestructura tecnológica para
            pequeñas y medianas empresas.
          </p>
          <div className="hero-actions" aria-label="Acciones principales">
            <a className="button button-primary" href="#servicios">
              Nuestros servicios
            </a>
            <a className="button button-secondary" href="#solucion">
              Conoce nuestra solución
            </a>
          </div>
        </div>

        <div className="network-panel" aria-label="Diagrama de red organizada">
          <div className="rack-card">
            <span>Rack principal</span>
            <div className="rack-lines" aria-hidden="true">
              <i></i>
              <i></i>
              <i></i>
            </div>
          </div>
          <div className="node node-router">Router</div>
          <div className="node node-switch">Switch</div>
          <div className="node node-ap">AP</div>
          <div className="node node-pc">PC</div>
          <div className="node node-print">PR</div>
          <span className="link link-one" aria-hidden="true"></span>
          <span className="link link-two" aria-hidden="true"></span>
          <span className="link link-three" aria-hidden="true"></span>
          <span className="link link-four" aria-hidden="true"></span>
        </div>
      </div>
    </section>
  );
}
