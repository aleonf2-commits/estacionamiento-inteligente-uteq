function formatearFecha(fechaHora) {
  return new Date(fechaHora).toLocaleString('es-EC', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function HistorialEspacio({ historial }) {
  if (!historial || historial.length === 0) {
    return <p className="estado-vacio">Todavía no hay registros históricos para este espacio.</p>;
  }

  const distanciaMax = Math.max(...historial.map((r) => r.distanciaDetectada), 50);

  return (
    <section className="historial" aria-label="Historial de cambios">
      <div className="historial__grafico">
        {historial.slice(0, 20).reverse().map((registro, i) => (
          <div key={`${registro.fechaHora}-${i}`} className="historial__barra-contenedor" title={`${registro.distanciaDetectada} cm`}>
            <div
              className={`historial__barra estado-${registro.estado}`}
              style={{ height: `${Math.max(6, (registro.distanciaDetectada / distanciaMax) * 100)}%` }}
            />
          </div>
        ))}
      </div>

      <table className="historial__tabla">
        <thead>
          <tr>
            <th>Fecha / hora</th>
            <th>Distancia (cm)</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {historial.map((registro, i) => (
            <tr key={`${registro.fechaHora}-${i}`}>
              <td>{formatearFecha(registro.fechaHora)}</td>
              <td>{registro.distanciaDetectada.toFixed(1)}</td>
              <td><span className={`etiqueta-estado estado-${registro.estado}`}>{registro.estado}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
