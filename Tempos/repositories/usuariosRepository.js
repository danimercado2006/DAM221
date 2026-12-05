import { conectarBD } from '../database/database';

// Busca un usuario por su correo electrónico
export const buscarUsuarioPorCorreo = async (correo) => {
  const db = await conectarBD();

  const usuario = await db.getFirstAsync(
    'SELECT * FROM usuarios WHERE LOWER(correo) = LOWER(?);',
    correo
  );

  return usuario;
};

// Obtiene un usuario por su id junto con su saldo de créditos
export const obtenerUsuarioPorId = async (idUsuario) => {
  const db = await conectarBD();

  const usuario = await db.getFirstAsync(
    `SELECT
       u.id_usuario,
       u.nombre,
       u.apellido,
       u.correo,
       u.telefono,
       u.foto_perfil,
       u.biografia,
       u.estado,
       u.promedio_reputacion,
       u.total_evaluaciones,
       u.cursos_impartidos,
       COALESCE(cc.saldo, 0) AS saldo,
       COALESCE(cc.saldo_retenido, 0) AS saldo_retenido
     FROM usuarios u
     LEFT JOIN cuentas_creditos cc ON cc.id_usuario = u.id_usuario
     WHERE u.id_usuario = ?;`,
    idUsuario
  );

  return usuario;
};

// Obtiene los nombres de roles activos de un usuario
export const obtenerRolesUsuario = async (idUsuario) => {
  const db = await conectarBD();

  const filas = await db.getAllAsync(
    `SELECT r.nombre
     FROM usuario_roles ur
     INNER JOIN roles r ON r.id_rol = ur.id_rol
     WHERE ur.id_usuario = ? AND ur.activo = 1;`,
    idUsuario
  );

  return filas.map((fila) => fila.nombre);
};

// Obtiene los permisos efectivos del usuario (por rol y por asignación directa)
export const obtenerPermisosUsuario = async (idUsuario) => {
  const db = await conectarBD();

  const filas = await db.getAllAsync(
    `SELECT DISTINCT p.codigo
     FROM permisos p
     LEFT JOIN rol_permisos rp ON rp.id_permiso = p.id_permiso
     LEFT JOIN usuario_roles ur ON ur.id_rol = rp.id_rol AND ur.id_usuario = ? AND ur.activo = 1
     LEFT JOIN usuario_permisos up ON up.id_permiso = p.id_permiso AND up.id_usuario = ? AND up.permitido = 1
     WHERE ur.id_usuario IS NOT NULL OR up.id_usuario IS NOT NULL;`,
    idUsuario,
    idUsuario
  );

  return filas.map((fila) => fila.codigo);
};

// Registra un usuario nuevo junto con su rol USER y su cuenta de créditos inicial en una transacción
export const registrarUsuarioBD = async (
  nombre,
  apellido,
  correo,
  contrasenaHash,
  creditosIniciales = 5
) => {
  const db = await conectarBD();
  let idUsuarioNuevo = null;

  await db.withTransactionAsync(async () => {
    const resultadoUsuario = await db.runAsync(
      `INSERT INTO usuarios (nombre, apellido, correo, contrasena_hash)
       VALUES (?, ?, ?, ?);`,
      nombre,
      apellido,
      correo,
      contrasenaHash
    );

    idUsuarioNuevo = resultadoUsuario.lastInsertRowId;

    const rolUser = await db.getFirstAsync(
      "SELECT id_rol FROM roles WHERE nombre = 'USER';"
    );

    if (rolUser) {
      await db.runAsync(
        'INSERT INTO usuario_roles (id_usuario, id_rol, activo) VALUES (?, ?, 1);',
        idUsuarioNuevo,
        rolUser.id_rol
      );
    }

    const resultadoCuenta = await db.runAsync(
      'INSERT INTO cuentas_creditos (id_usuario, saldo, saldo_retenido) VALUES (?, ?, 0);',
      idUsuarioNuevo,
      creditosIniciales
    );

    if (creditosIniciales > 0) {
      await db.runAsync(
        `INSERT INTO movimientos_creditos
         (id_cuenta, tipo, monto, referencia_key, descripcion, realizado_por)
         VALUES (?, 'CREDITO_INICIAL', ?, ?, ?, ?);`,
        resultadoCuenta.lastInsertRowId,
        creditosIniciales,
        `init:${idUsuarioNuevo}`,
        'Créditos iniciales de bienvenida',
        idUsuarioNuevo
      );
    }
  });

  return idUsuarioNuevo;
};
