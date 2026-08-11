import Image from "next/image";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Solución", href: "#solucion" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Navegación principal">
        <a className="brand" href="#inicio" aria-label="CORETECH, ir al inicio">
          <Image
            className="brand-logo"
            src="/logo-coretech.jpg"
            alt=""
            width="44"
            height="44"
            aria-hidden="true"
          />
          <span className="brand-text">CORETECH</span>
        </a>

        <div className="desktop-nav">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <details className="mobile-menu">
          <summary aria-label="Abrir menú de navegación">
            <span></span>
            <span></span>
            <span></span>
          </summary>
          <div className="mobile-links">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </details>
      </nav>
    </header>
  );
}
