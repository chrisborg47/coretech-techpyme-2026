const devices = [
  {
    equipment: "SW-01",
    type: "Switch",
    location: "Rack principal",
    ip: "192.168.1.2",
    status: "Activo",
  },
  {
    equipment: "AP-01",
    type: "Access Point",
    location: "Recepción",
    ip: "192.168.1.10",
    status: "Activo",
  },
  {
    equipment: "PC-01",
    type: "Computadora",
    location: "Administración",
    ip: "192.168.1.20",
    status: "Activo",
  },
  {
    equipment: "PR-01",
    type: "Impresora",
    location: "Oficina",
    ip: "192.168.1.30",
    status: "Activo",
  },
];

export function InfrastructureTable() {
  return (
    <section className="section info-system-section">
      <div className="section-shell info-system-grid">
        <div className="section-heading align-left">
          <p className="eyebrow">Sistemas de información</p>
          <h2>Infraestructura documentada</h2>
          <p>
            CORETECH no solo organiza la red física. También documenta los
            equipos para facilitar su mantenimiento y administración.
          </p>
        </div>

        <div className="table-card" aria-label="Inventario conceptual de equipos">
          <table>
            <caption>Ejemplo conceptual de registro de dispositivos</caption>
            <thead>
              <tr>
                <th scope="col">Equipo</th>
                <th scope="col">Tipo</th>
                <th scope="col">Ubicación</th>
                <th scope="col">IP</th>
                <th scope="col">Estado</th>
              </tr>
            </thead>
            <tbody>
              {devices.map((device) => (
                <tr key={device.equipment}>
                  <td>{device.equipment}</td>
                  <td>{device.type}</td>
                  <td>{device.location}</td>
                  <td>{device.ip}</td>
                  <td>
                    <span className="status-pill">{device.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
