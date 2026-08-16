import EspacioCard from './EspacioCard';

export default function CuadriculaEstacionamiento({ espacios }) {
  const columnas = [1, 2, 3, 4];

  if (espacios.length === 0) {
    return <p className="estado-vacio">Sincronizando sensores…</p>;
  }

  return (
    <section className="cuadricula" aria-label="Cuadrícula de 80 espacios">
      {columnas.map((col) => (
        <div key={col} className="cuadricula__columna">
          <h3 className="cuadricula__titulo-columna">Columna {col}</h3>
          <div className="cuadricula__espacios">
            {espacios
              .filter((e) => e.columna === col)
              .map((espacio) => (
                <EspacioCard key={espacio.id} espacio={espacio} />
              ))}
          </div>
        </div>
      ))}
    </section>
  );
}
