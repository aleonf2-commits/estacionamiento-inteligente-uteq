import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue, set, update } from 'firebase/database';

// Configuración de Firebase — se completa mediante variables de entorno (.env)
// Ver .env.example para la lista de variables requeridas.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

/** Escribe (o sobrescribe) el nodo completo de espacios en la RTDB. */
export function escribirEspacios(espaciosPorId) {
  return set(ref(db, 'espacios'), espaciosPorId);
}

/** Actualiza un único espacio (distancia, estado, fechaHora) sin tocar el resto. */
export function actualizarEspacio(id, datos) {
  return update(ref(db, `espacios/${id}`), datos);
}

/** Agrega un registro puntual al historial de un espacio, indexado por timestamp. */
export function agregarHistorial(id, registro) {
  return update(ref(db, `historial/${id}`), { [registro.fechaHora]: registro });
}

/** Suscribe un callback a cambios en tiempo real de un nodo de la RTDB. */
export function suscribirseA(path, callback) {
  const nodeRef = ref(db, path);
  const unsubscribe = onValue(nodeRef, (snapshot) => {
    callback(snapshot.val());
  });
  return unsubscribe;
}
