import { COLUMNAS, ESPACIOS_POR_COLUMNA } from '../data/generarEspacios';

export default function ResumenEstacionamiento({ resumen }) {
  const { total, libres, ocupados, porcentajeDisponible } = resumen;

  const tarjetas = [
    { etiqueta: 'Total', valor: total, nota: 'espacios monitoreados', tono: 'neutro' },
    { etiqueta: 'Disponibles', valor: libres, nota: `${porcentajeDisponible.toFixed(0)}% del parqueadero`, tono: 'libre' },
    { etiqueta: 'Ocupados', valor: ocupados, nota: `${(100 - porcentajeDisponible).toFixed(0)}% del parqueadero`, tono: 'ocupado' },
    { etiqueta: 'Distribución', valor: `${COLUMNAS} × ${ESPACIOS_POR_COLUMNA}`, nota: 'columnas × espacios', tono: 'neutro' },
  ];

  return (
    <section className="resumen-grid" aria-label="Estadísticas del estacionamiento">
      {tarjetas.map((t) => (
        <div key={t.etiqueta} className={`tarjeta-resumen tono-${t.tono}`}>
          <span className="tarjeta-resumen__etiqueta">{t.etiqueta}</span>
          <span className="tarjeta-resumen__valor">{t.valor}</span>
          <span className="tarjeta-resumen__nota">{t.nota}</span>
        </div>
      ))}
    </section>
  );
}
