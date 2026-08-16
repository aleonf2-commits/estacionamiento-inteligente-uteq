import { useEffect, useState } from 'react';
import { suscribirseA } from '../services/firebase';

/** Suscribe el espacio individual (`espacios/:id`) y su historial (`historial/:id`). */
export default function useHistorialEspacio(id) {
  const [espacio, setEspacio] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (!id) return undefined;
    setCargando(true);

    const unsubEspacio = suscribirseA(`espacios/${id}`, (data) => {
      setEspacio(data);
      setCargando(false);
    });

    const unsubHistorial = suscribirseA(`historial/${id}`, (data) => {
      const registros = Object.values(data || {}).sort((a, b) => b.fechaHora - a.fechaHora);
      setHistorial(registros);
    });

    return () => {
      unsubEspacio();
      unsubHistorial();
    };
  }, [id]);

  return { espacio, historial, cargando };
}
