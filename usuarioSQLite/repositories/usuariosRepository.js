import { conectarBD } from '../database/database';
export const obtenerTodos = async () => {

    const db = await conectarBD();

    const usuarios = await db.getAllAsync(
        'SELECT * FROM usuarios'
    );

    return usuarios;
};
export const insertarUsuario = async (id, nombre, edad) => {

    const db = await conectarBD();

    await db.runAsync(
        'INSERT INTO usuarios (id, nombre, edad) VALUES (?, ?, ?)',
        id,
        nombre,
        edad
    );

};
export const actualizarUsuario = async (id, nombre, edad) => {

    const db = await conectarBD();

    await db.runAsync(
        'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
        nombre,
        edad,
        id
    );

};
export const eliminarUsuario = async (id) => {

    const db = await conectarBD();

    await db.runAsync(
        'DELETE FROM usuarios WHERE id = ?',
        id
    );

};