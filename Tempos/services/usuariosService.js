import {
  buscarUsuarioPorCorreo,
  obtenerPermisosUsuario,
  obtenerRolesUsuario,
  obtenerUsuarioPorId,
  registrarUsuarioBD,
} from '../repositories/usuariosRepository';

let sesionActual = null;

export const obtenerSesionActual = () => sesionActual;

export const cerrarSesionActual = () => {
  sesionActual = null;
};

export const esSuperAdmin = (sesion = sesionActual) => {
  return Boolean(sesion?.roles?.includes('SUPER_ADMIN'));
};

export const esAdmin = (sesion = sesionActual) => {
  return Boolean(
    sesion?.roles?.includes('ADMINISTRADOR') || sesion?.roles?.includes('SUPER_ADMIN')
  );
};

export const tienePermiso = (permiso, sesion = sesionActual) => {
  if (!sesion) {
    return false;
  }
  if (esSuperAdmin(sesion)) {
    return true;
  }
  return Boolean(sesion?.permisos?.includes(permiso));
};

export const puedeEditarAdmin = (idObjetivo, sesion = sesionActual) => {
  if (!tienePermiso('manage_admins', sesion)) {
    return false;
  }
  if (!esSuperAdmin(sesion) && Number(idObjetivo) === Number(sesion?.usuario?.id_usuario)) {
    return false;
  }
  return true;
};


const generarHashSimple = (contrasena) => {
  let suma = 0;
  for (let i = 0; i < contrasena.length; i += 1) {
    suma = (suma * 31 + contrasena.charCodeAt(i)) % 1000000007;
  }
  return `LOCAL_HASH:${suma}:${contrasena.length}`;
};

const validarCorreo = (correo) => {
  const texto = (correo || '').trim().toLowerCase();
  if (!texto) {
    throw new Error('El correo electrónico es obligatorio.');
  }
  if (!texto.includes('@') || !texto.includes('.')) {
    throw new Error('Ingresa un correo electrónico válido.');
  }
  return texto;
};

const validarNombreCompleto = (nombreCompleto) => {
  const limpio = (nombreCompleto || '').trim();
  if (!limpio) {
    throw new Error('El nombre completo es obligatorio.');
  }
  const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
  if (!soloLetras.test(limpio)) {
    throw new Error('El nombre solo debe contener letras y espacios.');
  }

  const partes = limpio.split(/\s+/);
  const nombre = partes[0];
  const apellido = partes.slice(1).join(' ');

  return { nombre, apellido };
};

const validarContrasena = (contrasena) => {
  if (!contrasena || contrasena.length < 6) {
    throw new Error('La contraseña debe tener al menos 6 caracteres.');
  }
};


export const registrarUsuario = async (
  nombreCompleto,
  correo,
  contrasena,
  confirmarContrasena
) => {
  const { nombre, apellido } = validarNombreCompleto(nombreCompleto);
  const correoLimpio = validarCorreo(correo);
  validarContrasena(contrasena);

  if (contrasena !== confirmarContrasena) {
    throw new Error('Las contraseñas no coinciden.');
  }

  const existente = await buscarUsuarioPorCorreo(correoLimpio);
  if (existente) {
    throw new Error('Ya existe una cuenta registrada con ese correo.');
  }

  const hash = generarHashSimple(contrasena);
  const idNuevo = await registrarUsuarioBD(nombre, apellido, correoLimpio, hash, 5);
  const usuario = await obtenerUsuarioPorId(idNuevo);
  const roles = await obtenerRolesUsuario(idNuevo);
  const permisos = await obtenerPermisosUsuario(idNuevo);

  sesionActual = { usuario, roles, permisos };
  return sesionActual;
};


export const iniciarSesion = async (correo, contrasena) => {
  const correoLimpio = validarCorreo(correo);

  if (!contrasena) {
    throw new Error('Ingresa tu contraseña.');
  }

  const usuarioBD = await buscarUsuarioPorCorreo(correoLimpio);
  if (!usuarioBD) {
    throw new Error('Correo o contraseña incorrectos.');
  }

  if (usuarioBD.estado !== 'ACTIVO') {
    throw new Error('Tu cuenta está inactiva o suspendida.');
  }

  const esDemo =
    usuarioBD.contrasena_hash === 'DEMO_HASH_REPLACE_WITH_ARGON2ID_OR_BCRYPT' &&
    contrasena === '123456';
  const hashIngresado = generarHashSimple(contrasena);

  if (!esDemo && usuarioBD.contrasena_hash !== hashIngresado) {
    throw new Error('Correo o contraseña incorrectos.');
  }

  const usuario = await obtenerUsuarioPorId(usuarioBD.id_usuario);
  const roles = await obtenerRolesUsuario(usuarioBD.id_usuario);
  const permisos = await obtenerPermisosUsuario(usuarioBD.id_usuario);

  sesionActual = { usuario, roles, permisos };
  return sesionActual;
};


export const verificarCorreoRecuperacion = async (correo) => {
  const correoLimpio = validarCorreo(correo);
  const usuario = await buscarUsuarioPorCorreo(correoLimpio);

  if (!usuario) {
    throw new Error('No encontramos una cuenta registrada con ese correo.');
  }

  return {
    correo: usuario.correo,
    nombre: usuario.nombre,
  };
};
