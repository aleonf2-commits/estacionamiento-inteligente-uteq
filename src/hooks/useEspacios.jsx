import { useEffect, useRef, useState } from 'react';
import { suscribirseA, escribirEspacios, actualizarEspacio, agregarHistorial } from '../services/firebase';
import { generarEspacios, simularActualizacion } from '../data/generarEspacios';

const INTERVALO_SIMULACION_MS = 8000;

/**
 * Se conecta a `espacios` en la RTDB en tiempo real. Si el nodo está vacío,
 * lo siembra con 80 espacios generados. Además dispara una simulación
 * periódica que actualiza distancia/estado de un subconjunto de sensores.
 */
export default function useEspacios() {
  const [espacios, setEspacios] = useState({});
  const [cargando, setCargando] = useState(true);
  const semilla = useRef(false);

  useEffect(() => {
    const unsubscribe = suscribirseA('espacios', (data) => {
      if (!data && !semilla.current) {
        semilla.current = true;
        escribirEspacios(generarEspacios());
        return;
      }
      setEspacios(data || {});
      setCargando(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setEspacios((actuales) => {
        if (Object.keys(actuales).length === 0) return actuales;

        const { espaciosActualizados, registrosHistorial } = simularActualizacion(actuales);
        Object.entries(espaciosActualizados).forEach(([id, cambios]) => {
          actualizarEspacio(id, cambios);
          agregarHistorial(id, cambios);
        });

        return actuales;
      });
    }, INTERVALO_SIMULACION_MS);

    return () => clearInterval(intervalo);
  }, []);

  const listaEspacios = Object.values(espacios).sort(
    (a, b) => a.columna - b.columna || a.numero - b.numero,
  );

  const total = listaEspacios.length;
  const libres = listaEspacios.filter((e) => e.estado === 'libre').length;
  const ocupados = listaEspacios.filter((e) => e.estado === 'ocupado').length;
  const porcentajeDisponible = total > 0 ? (libres / total) * 100 : 0;

  return {
    espacios: listaEspacios,
    cargando,
    resumen: { total, libres, ocupados, porcentajeDisponible },
  };
}
