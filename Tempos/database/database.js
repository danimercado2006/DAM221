import * as SQLite from 'expo-sqlite';
import { CREAR_TABLAS_SQL, DATOS_INICIALES_SQL } from './schema';

let db = null;

// Abre la conexión  
export const conectarBD = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync('tempos.db');
  }

  return db;
};

// Crea las tablas si no existen e inserta los datos 
export const inicializarBD = async () => {
  const database = await conectarBD();

  
  await database.execAsync('PRAGMA foreign_keys = ON;');

  // Crea todas las tablas, vistas e índices
  await database.execAsync(CREAR_TABLAS_SQL);

  // Verifica si la base de datos ya tiene los roles 
  const resultado = await database.getFirstAsync(
    'SELECT COUNT(*) AS total FROM roles;'
  );

  if (resultado.total === 0) {
    await database.withTransactionAsync(async () => {
      await database.execAsync(DATOS_INICIALES_SQL);
    });
  }
};

// Consulta las tablas creadas 
export const verificarTablasBD = async () => {
  const database = await conectarBD();

  const tablas = await database.getAllAsync(
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name;"
  );

  return tablas.map((fila) => fila.name);
};
