import {
    obtenerTodos,
    insertarUsuario,
    actualizarUsuario,
    eliminarUsuario
} from '../repositories/usuariosRepository'

const validarNombre = (nombre) => {

    if (!nombre.trim()) {
        throw new Error('El nombre es obligatorio');
    }


};


const validarEdad = (edad) => {

    if (edad === '' || edad === null || edad === undefined) {
        throw new Error('La edad es obligatoria');
    }

    if (!Number.isInteger(Number(edad))) {
        throw new Error('La edad debe ser un número entero');
    }

    if (Number(edad) < 1 || Number(edad) > 120) {
        throw new Error('La edad debe estar entre 1 y 120 años');
    }

};
export const obtenerUsuarios = async () => {
    return await obtenerTodos();
};
export const agregarUsuario = async (nombre, edad) => {

    validarNombre(nombre);
    validarEdad(edad);

    const id = Date.now().toString();

    await insertarUsuario(
        id,
        nombre.trim(),
        Number(edad)
    );

};
export const actualizarUsuarioService = async (id, nombre, edad) => {

    validarNombre(nombre);
    validarEdad(edad);

    await actualizarUsuario(
        id,
        nombre.trim(),
        Number(edad)
    );

};
export const eliminarUsuarioService = async (id) => {

    await eliminarUsuario(id);

};