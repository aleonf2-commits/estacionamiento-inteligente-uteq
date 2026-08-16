export default function ResumenEstacionamiento({ resumen }) {
  const { total, libres, ocupados, porcentajeDisponible } = resumen;

  const tarjetas = [
    { etiqueta: 'Total de espacios', valor: total, tono: 'neutro' },
    { etiqueta: 'Espacios libres', valor: libres, tono: 'libre' },
    { etiqueta: 'Espacios ocupados', valor: ocupados, tono: 'ocupado' },
    { etiqueta: 'Disponibilidad', valor: `${porcentajeDisponible.toFixed(1)}%`, tono: 'neutro' },
  ];

  return (
    <section className="resumen-grid" aria-label="Estadísticas del estacionamiento">
      {tarjetas.map((t) => (
        <div key={t.etiqueta} className={`tarjeta-resumen tono-${t.tono}`}>
          <span className="tarjeta-resumen__valor">{t.valor}</span>
          <span className="tarjeta-resumen__etiqueta">{t.etiqueta}</span>
        </div>
      ))}
    </section>
  );
}
