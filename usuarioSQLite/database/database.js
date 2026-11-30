import * as SQLite from 'expo-sqlite';
let db = null;

export const conectarBD = async () => {

    if (!db) {
        db = await SQLite.openDatabaseAsync('usuarios.db');
    }

    return db;
};
export const inicializarBD = async () => {

    const database = await conectarBD();

    await database.execAsync(`
        CREATE TABLE IF NOT EXISTS usuarios (
            id TEXT PRIMARY KEY NOT NULL,
            nombre TEXT NOT NULL,
            edad INTEGER NOT NULL
        );
    `);

};