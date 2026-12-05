// Esquema oficial de TEMPOS basado en TemposDB_SQLite_Final.sql

export const CREAR_TABLAS_SQL = `
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    apellido TEXT NOT NULL,
    correo TEXT NOT NULL UNIQUE,
    contrasena_hash TEXT NOT NULL,
    telefono TEXT NULL,
    foto_perfil TEXT NULL,
    biografia TEXT NULL,
    fecha_registro TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    estado TEXT NOT NULL DEFAULT 'ACTIVO' CHECK (estado IN ('ACTIVO','INACTIVO','SUSPENDIDO')),
    promedio_reputacion NUMERIC NOT NULL DEFAULT 0.00,
    total_evaluaciones INTEGER NOT NULL DEFAULT 0,
    cursos_impartidos INTEGER NOT NULL DEFAULT 0,
    actualizado_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_usuario_reputacion CHECK (promedio_reputacion BETWEEN 0 AND 5)
);

CREATE TABLE IF NOT EXISTS roles (
    id_rol INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE,
    descripcion TEXT NULL
);

CREATE TABLE IF NOT EXISTS permisos (
    id_permiso INTEGER PRIMARY KEY AUTOINCREMENT,
    codigo TEXT NOT NULL UNIQUE,
    descripcion TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS usuario_roles (
    id_usuario INTEGER NOT NULL,
    id_rol INTEGER NOT NULL,
    asignado_por INTEGER NULL,
    fecha_asignacion TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    activo INTEGER NOT NULL DEFAULT 1,
    PRIMARY KEY (id_usuario, id_rol),
    CONSTRAINT fk_ur_usuario FOREIGN KEY (id_usuario)
      REFERENCES usuarios(id_usuario),
    CONSTRAINT fk_ur_rol FOREIGN KEY (id_rol)
      REFERENCES roles(id_rol),
    CONSTRAINT fk_ur_asignado_por FOREIGN KEY (asignado_por)
      REFERENCES usuarios(id_usuario)
);

CREATE TABLE IF NOT EXISTS rol_permisos (
    id_rol INTEGER NOT NULL,
    id_permiso INTEGER NOT NULL,
    PRIMARY KEY (id_rol, id_permiso),
    CONSTRAINT fk_rp_rol FOREIGN KEY (id_rol)
      REFERENCES roles(id_rol) ON DELETE CASCADE,
    CONSTRAINT fk_rp_permiso FOREIGN KEY (id_permiso)
      REFERENCES permisos(id_permiso) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS usuario_permisos (
    id_usuario INTEGER NOT NULL,
    id_permiso INTEGER NOT NULL,
    permitido INTEGER NOT NULL DEFAULT 1,
    asignado_por INTEGER NULL,
    fecha_asignacion TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id_usuario, id_permiso),
    CONSTRAINT fk_up_usuario FOREIGN KEY (id_usuario)
      REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
    CONSTRAINT fk_up_permiso FOREIGN KEY (id_permiso)
      REFERENCES permisos(id_permiso) ON DELETE CASCADE,
    CONSTRAINT fk_up_asignado_por FOREIGN KEY (asignado_por)
      REFERENCES usuarios(id_usuario)
);

CREATE TABLE IF NOT EXISTS categorias (
    id_categoria INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE,
    descripcion TEXT NULL,
    estado TEXT NOT NULL DEFAULT 'ACTIVA' CHECK (estado IN ('ACTIVA','INACTIVA')),
    creado_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS habilidades (
    id_habilidad INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    descripcion TEXT NULL,
    estado TEXT NOT NULL DEFAULT 'ACTIVA' CHECK (estado IN ('ACTIVA','INACTIVA')),
    id_categoria INTEGER NOT NULL,
    CONSTRAINT uq_habilidad_categoria UNIQUE (nombre, id_categoria),
    CONSTRAINT fk_habilidad_categoria FOREIGN KEY (id_categoria)
      REFERENCES categorias(id_categoria)
);

CREATE TABLE IF NOT EXISTS usuario_habilidades (
    id_usuario INTEGER NOT NULL,
    id_habilidad INTEGER NOT NULL,
    tipo TEXT NOT NULL DEFAULT 'AMBAS' CHECK (tipo IN ('OFRECE','BUSCA','AMBAS')),
    nivel TEXT CHECK (nivel IN ('PRINCIPIANTE','INTERMEDIO','AVANZADO','EXPERTO')) NULL,
    PRIMARY KEY (id_usuario, id_habilidad),
    CONSTRAINT fk_uh_usuario FOREIGN KEY (id_usuario)
      REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
    CONSTRAINT fk_uh_habilidad FOREIGN KEY (id_habilidad)
      REFERENCES habilidades(id_habilidad) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS cursos (
    id_curso INTEGER PRIMARY KEY AUTOINCREMENT,
    id_instructor INTEGER NOT NULL,
    id_categoria INTEGER NOT NULL,
    titulo TEXT NOT NULL,
    descripcion TEXT NOT NULL,
    duracion_horas NUMERIC NOT NULL,
    creditos_por_participante NUMERIC NOT NULL,
    cupo_maximo INTEGER NOT NULL,
    modalidad TEXT NOT NULL CHECK (modalidad IN ('PRESENCIAL','EN_LINEA','HIBRIDA')),
    ubicacion TEXT NULL,
    requisitos TEXT NULL,
    fecha_inicio TEXT NULL,
    fecha_fin TEXT NULL,
    estado TEXT NOT NULL DEFAULT 'BORRADOR' CHECK (estado IN (
      'BORRADOR','PUBLICADO','SOLICITUDES_ABIERTAS',
      'SOLICITUDES_CERRADAS','PROGRAMADO','EN_PROGRESO',
      'FINALIZADO','CANCELADO','SUSPENDIDO'
    )),
    motivo_rechazo TEXT NULL,
    motivo_cancelacion TEXT NULL,
    publicado_en TEXT NULL,
    creado_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_curso_instructor FOREIGN KEY (id_instructor)
      REFERENCES usuarios(id_usuario),
    CONSTRAINT fk_curso_categoria FOREIGN KEY (id_categoria)
      REFERENCES categorias(id_categoria),
    CONSTRAINT chk_curso_duracion CHECK (duracion_horas > 0),
    CONSTRAINT chk_curso_creditos CHECK (creditos_por_participante >= 0),
    CONSTRAINT chk_curso_cupo CHECK (cupo_maximo > 0),
    CONSTRAINT chk_curso_fechas CHECK (
      fecha_fin IS NULL OR fecha_inicio IS NULL OR fecha_fin > fecha_inicio
    )
);

CREATE TABLE IF NOT EXISTS solicitudes_curso (
    id_solicitud INTEGER PRIMARY KEY AUTOINCREMENT,
    id_curso INTEGER NOT NULL,
    id_participante INTEGER NOT NULL,
    mensaje TEXT NULL,
    estado TEXT NOT NULL DEFAULT 'PENDIENTE' CHECK (estado IN (
      'PENDIENTE','ACEPTADA','RECHAZADA','CANCELADA'
    )),
    fecha_solicitud TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    revisada_por INTEGER NULL,
    fecha_revision TEXT NULL,
    respuesta_instructor TEXT NULL,
    CONSTRAINT fk_solicitud_curso FOREIGN KEY (id_curso)
      REFERENCES cursos(id_curso),
    CONSTRAINT fk_solicitud_participante FOREIGN KEY (id_participante)
      REFERENCES usuarios(id_usuario),
    CONSTRAINT fk_solicitud_revisor FOREIGN KEY (revisada_por)
      REFERENCES usuarios(id_usuario),
    CONSTRAINT uq_solicitud_curso_participante
      UNIQUE (id_curso, id_participante)
);

CREATE TABLE IF NOT EXISTS inscripciones (
    id_inscripcion INTEGER PRIMARY KEY AUTOINCREMENT,
    id_curso INTEGER NOT NULL,
    id_participante INTEGER NOT NULL,
    id_solicitud INTEGER NOT NULL UNIQUE,
    estado TEXT NOT NULL DEFAULT 'INSCRITO' CHECK (estado IN (
      'INSCRITO','EN_CURSO','COMPLETADO','CANCELADO','INASISTENCIA'
    )),
    creditos_acordados NUMERIC NOT NULL,
    creditos_retenidos INTEGER NOT NULL DEFAULT 0,
    asistencia_confirmada INTEGER NULL,
    fecha_inscripcion TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fecha_finalizacion TEXT NULL,
    CONSTRAINT fk_inscripcion_curso FOREIGN KEY (id_curso)
      REFERENCES cursos(id_curso),
    CONSTRAINT fk_inscripcion_participante FOREIGN KEY (id_participante)
      REFERENCES usuarios(id_usuario),
    CONSTRAINT fk_inscripcion_solicitud FOREIGN KEY (id_solicitud)
      REFERENCES solicitudes_curso(id_solicitud),
    CONSTRAINT uq_inscripcion_curso_participante
      UNIQUE (id_curso, id_participante),
    CONSTRAINT chk_inscripcion_creditos CHECK (creditos_acordados >= 0)
);

CREATE TABLE IF NOT EXISTS cuentas_creditos (
    id_cuenta INTEGER PRIMARY KEY AUTOINCREMENT,
    id_usuario INTEGER NOT NULL UNIQUE,
    saldo NUMERIC NOT NULL DEFAULT 0.00,
    saldo_retenido NUMERIC NOT NULL DEFAULT 0.00,
    actualizado_en TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_cuenta_usuario FOREIGN KEY (id_usuario)
      REFERENCES usuarios(id_usuario),
    CONSTRAINT chk_cuenta_saldo CHECK (saldo >= 0),
    CONSTRAINT chk_cuenta_retenido CHECK (saldo_retenido >= 0),
    CONSTRAINT chk_cuenta_retenido_saldo CHECK (saldo_retenido <= saldo)
);

CREATE TABLE IF NOT EXISTS movimientos_creditos (
    id_movimiento INTEGER PRIMARY KEY AUTOINCREMENT,
    id_cuenta INTEGER NOT NULL,
    id_curso INTEGER NULL,
    id_inscripcion INTEGER NULL,
    tipo TEXT NOT NULL CHECK (tipo IN (
      'CREDITO_INICIAL','RESERVA','LIBERACION_RESERVA',
      'DEBITO','CREDITO','REEMBOLSO','AJUSTE'
    )),
    monto NUMERIC NOT NULL,
    referencia_key TEXT NOT NULL UNIQUE,
    descripcion TEXT NULL,
    realizado_por INTEGER NULL,
    fecha_movimiento TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_mov_cuenta FOREIGN KEY (id_cuenta)
      REFERENCES cuentas_creditos(id_cuenta),
    CONSTRAINT fk_mov_curso FOREIGN KEY (id_curso)
      REFERENCES cursos(id_curso),
    CONSTRAINT fk_mov_inscripcion FOREIGN KEY (id_inscripcion)
      REFERENCES inscripciones(id_inscripcion),
    CONSTRAINT fk_mov_actor FOREIGN KEY (realizado_por)
      REFERENCES usuarios(id_usuario),
    CONSTRAINT chk_mov_monto CHECK (monto > 0)
);

CREATE TABLE IF NOT EXISTS evaluaciones (
    id_evaluacion INTEGER PRIMARY KEY AUTOINCREMENT,
    id_inscripcion INTEGER NOT NULL,
    id_curso INTEGER NOT NULL,
    id_autor INTEGER NOT NULL,
    id_evaluado INTEGER NOT NULL,
    tipo TEXT NOT NULL CHECK (tipo IN (
      'INSTRUCTOR_A_PARTICIPANTE',
      'PARTICIPANTE_A_INSTRUCTOR'
    )),
    puntuacion INTEGER NOT NULL,
    comentario TEXT NULL,
    observaciones TEXT NULL,
    fecha_evaluacion TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_eval_inscripcion FOREIGN KEY (id_inscripcion)
      REFERENCES inscripciones(id_inscripcion),
    CONSTRAINT fk_eval_curso FOREIGN KEY (id_curso)
      REFERENCES cursos(id_curso),
    CONSTRAINT fk_eval_autor FOREIGN KEY (id_autor)
      REFERENCES usuarios(id_usuario),
    CONSTRAINT fk_eval_evaluado FOREIGN KEY (id_evaluado)
      REFERENCES usuarios(id_usuario),
    CONSTRAINT uq_eval_unica_por_tipo
      UNIQUE (id_inscripcion, id_autor, tipo),
    CONSTRAINT chk_eval_puntuacion CHECK (puntuacion BETWEEN 1 AND 5)
);

CREATE TABLE IF NOT EXISTS favoritos_cursos (
    id_usuario INTEGER NOT NULL,
    id_curso INTEGER NOT NULL,
    fecha_agregado TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id_usuario, id_curso),
    CONSTRAINT fk_fav_usuario FOREIGN KEY (id_usuario)
      REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
    CONSTRAINT fk_fav_curso FOREIGN KEY (id_curso)
      REFERENCES cursos(id_curso) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS auditoria_administrativa (
    id_auditoria INTEGER PRIMARY KEY AUTOINCREMENT,
    id_administrador INTEGER NOT NULL,
    accion TEXT NOT NULL,
    entidad TEXT NOT NULL,
    id_entidad TEXT NULL,
    detalle TEXT NULL,
    direccion_ip TEXT NULL,
    fecha_accion TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_auditoria_admin FOREIGN KEY (id_administrador)
      REFERENCES usuarios(id_usuario)
);

CREATE TABLE IF NOT EXISTS notificaciones (
    id_notificacion INTEGER PRIMARY KEY AUTOINCREMENT,
    id_usuario INTEGER NOT NULL,
    titulo TEXT NOT NULL,
    mensaje TEXT NOT NULL,
    tipo TEXT NOT NULL,
    referencia_tipo TEXT NULL,
    referencia_id INTEGER NULL,
    leida INTEGER NOT NULL DEFAULT 0,
    fecha_creacion TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_notificacion_usuario FOREIGN KEY (id_usuario)
      REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

CREATE VIEW IF NOT EXISTS vw_cursos_resumen AS
SELECT
    c.id_curso,
    c.titulo,
    c.estado,
    c.duracion_horas,
    c.creditos_por_participante,
    c.cupo_maximo,
    c.modalidad,
    c.fecha_inicio,
    c.fecha_fin,
    c.id_instructor,
    (u.nombre || ' ' || u.apellido) AS instructor,
    cat.nombre AS categoria,
    COUNT(DISTINCT CASE
      WHEN i.estado IN ('INSCRITO','EN_CURSO') THEN i.id_inscripcion
    END) AS participantes_activos
FROM cursos c
JOIN usuarios u ON u.id_usuario = c.id_instructor
JOIN categorias cat ON cat.id_categoria = c.id_categoria
LEFT JOIN inscripciones i ON i.id_curso = c.id_curso
GROUP BY
    c.id_curso, c.titulo, c.estado, c.duracion_horas,
    c.creditos_por_participante, c.cupo_maximo, c.modalidad,
    c.fecha_inicio, c.fecha_fin, c.id_instructor,
    u.nombre, u.apellido, cat.nombre;

CREATE VIEW IF NOT EXISTS vw_saldo_creditos AS
SELECT
    cc.id_usuario,
    u.nombre,
    u.apellido,
    cc.saldo,
    cc.saldo_retenido,
    (cc.saldo - cc.saldo_retenido) AS saldo_disponible
FROM cuentas_creditos cc
JOIN usuarios u ON u.id_usuario = cc.id_usuario;

CREATE VIEW IF NOT EXISTS vw_reputacion_usuarios AS
SELECT
    u.id_usuario,
    u.nombre,
    u.apellido,
    COALESCE(ROUND(AVG(e.puntuacion), 2), 0.00) AS promedio_calificaciones,
    COUNT(e.id_evaluacion) AS total_evaluaciones
FROM usuarios u
LEFT JOIN evaluaciones e ON e.id_evaluado = u.id_usuario
GROUP BY u.id_usuario, u.nombre, u.apellido;

CREATE VIEW IF NOT EXISTS vw_servicios_compatibilidad AS
SELECT
    id_curso AS id_servicio,
    titulo AS nombre,
    descripcion,
    duracion_horas AS duracion,
    estado,
    id_instructor AS id_usuario,
    id_categoria,
    creditos_por_participante AS creditos
FROM cursos;

CREATE INDEX IF NOT EXISTS idx_cursos_estado ON cursos (estado);
CREATE INDEX IF NOT EXISTS idx_cursos_instructor ON cursos (id_instructor);
CREATE INDEX IF NOT EXISTS idx_cursos_categoria ON cursos (id_categoria);
CREATE INDEX IF NOT EXISTS idx_solicitudes_estado ON solicitudes_curso (estado);
CREATE INDEX IF NOT EXISTS idx_solicitudes_participante ON solicitudes_curso (id_participante);
CREATE INDEX IF NOT EXISTS idx_inscripciones_estado ON inscripciones (estado);
CREATE INDEX IF NOT EXISTS idx_mov_cuenta_fecha ON movimientos_creditos (id_cuenta, fecha_movimiento);
CREATE INDEX IF NOT EXISTS idx_mov_curso ON movimientos_creditos (id_curso);
CREATE INDEX IF NOT EXISTS idx_eval_evaluado ON evaluaciones (id_evaluado);
CREATE INDEX IF NOT EXISTS idx_eval_curso ON evaluaciones (id_curso);
CREATE INDEX IF NOT EXISTS idx_auditoria_admin_fecha ON auditoria_administrativa (id_administrador, fecha_accion);
CREATE INDEX IF NOT EXISTS idx_auditoria_entidad ON auditoria_administrativa (entidad, id_entidad);
CREATE INDEX IF NOT EXISTS idx_notificaciones_usuario ON notificaciones (id_usuario, leida, fecha_creacion);
`;

export const DATOS_INICIALES_SQL = `
INSERT INTO roles (nombre, descripcion) VALUES
('USER', 'Usuario de TEMPOS'),
('INSTRUCTOR', 'Usuario habilitado para impartir cursos'),
('ADMINISTRADOR', 'Administrador con permisos granulares'),
('SUPER_ADMIN', 'Administrador con control total');

INSERT INTO permisos (codigo, descripcion) VALUES
('manage_users', 'Consultar y gestionar usuarios'),
('manage_admins', 'Crear administradores y asignar permisos'),
('manage_courses', 'Revisar y gestionar cursos'),
('manage_credits', 'Consultar y gestionar créditos'),
('view_reports', 'Consultar reportes y estadísticas');

INSERT INTO rol_permisos (id_rol, id_permiso)
SELECT r.id_rol, p.id_permiso
FROM roles r CROSS JOIN permisos p
WHERE r.nombre = 'SUPER_ADMIN';

INSERT INTO usuarios
(id_usuario, nombre, apellido, correo, contrasena_hash, telefono, foto_perfil,
 biografia, fecha_registro, estado, promedio_reputacion, total_evaluaciones, cursos_impartidos)
VALUES
(1,'Daniela','Mercado','daniela@tempos.demo','DEMO_HASH_REPLACE_WITH_ARGON2ID_OR_BCRYPT','4421000001',NULL,'Interesada en tecnología y programación','2026-11-01 09:00:00','ACTIVO',4.80,2,3),
(2,'Ana','López','ana@tempos.demo','DEMO_HASH_REPLACE_WITH_ARGON2ID_OR_BCRYPT','4421000002',NULL,'Imparte cursos de diseño','2026-11-02 09:00:00','ACTIVO',4.50,1,2),
(3,'Roberto','Hernández','roberto@tempos.demo','DEMO_HASH_REPLACE_WITH_ARGON2ID_OR_BCRYPT','4421000003',NULL,'Aprende programación','2026-11-03 09:00:00','ACTIVO',4.00,1,0),
(4,'Laura','García','laura@tempos.demo','DEMO_HASH_REPLACE_WITH_ARGON2ID_OR_BCRYPT','4421000004',NULL,'Administradora principal','2026-11-01 08:00:00','ACTIVO',0.00,0,0);

INSERT INTO usuario_roles (id_usuario,id_rol,asignado_por,activo) VALUES
(1,1,NULL,1),(1,2,NULL,1),
(2,1,NULL,1),(2,2,NULL,1),
(3,1,NULL,1),
(4,1,NULL,1),(4,4,NULL,1);

INSERT INTO usuario_permisos
(id_usuario,id_permiso,permitido,asignado_por) VALUES
(4,1,1,4),(4,2,1,4),(4,3,1,4),(4,4,1,4),(4,5,1,4);

INSERT INTO categorias (id_categoria,nombre,descripcion,estado) VALUES
(1,'Tecnología','Programación e informática','ACTIVA'),
(2,'Educación','Enseñanza y aprendizaje','ACTIVA'),
(3,'Arte','Dibujo y diseño','ACTIVA'),
(4,'Idiomas','Aprendizaje de idiomas','ACTIVA');

INSERT INTO habilidades (id_habilidad,nombre,descripcion,estado,id_categoria) VALUES
(1,'Programación','Desarrollo de software','ACTIVA',1),
(2,'Diseño gráfico','Diseño visual','ACTIVA',3),
(3,'Inglés','Práctica del idioma inglés','ACTIVA',4);

INSERT INTO usuario_habilidades (id_usuario,id_habilidad,tipo,nivel) VALUES
(1,1,'OFRECE','INTERMEDIO'),
(1,3,'AMBAS','AVANZADO'),
(2,2,'OFRECE','AVANZADO'),
(3,1,'BUSCA','PRINCIPIANTE');

INSERT INTO cursos
(id_curso,id_instructor,id_categoria,titulo,descripcion,duracion_horas,
 creditos_por_participante,cupo_maximo,modalidad,ubicacion,requisitos,
 fecha_inicio,fecha_fin,estado,publicado_en)
VALUES
(1,2,3,'Introducción al diseño gráfico','Fundamentos de composición y color',2.00,2.00,5,'EN_LINEA',NULL,'Tener acceso a computadora','2026-12-10 10:00:00','2026-12-10 12:00:00','FINALIZADO','2026-11-20 10:00:00'),
(2,1,1,'Fundamentos de programación','Conceptos básicos de programación',3.00,3.00,4,'PRESENCIAL','Querétaro, México','Conocimientos básicos de computación','2026-12-15 09:00:00','2026-12-15 12:00:00','SOLICITUDES_ABIERTAS','2026-11-22 10:00:00');

INSERT INTO solicitudes_curso
(id_solicitud,id_curso,id_participante,mensaje,estado,fecha_solicitud,
 revisada_por,fecha_revision,respuesta_instructor)
VALUES
(1,1,1,'Me interesa aprender diseño','ACEPTADA','2026-11-21 11:00:00',2,'2026-11-21 12:00:00','Solicitud aceptada'),
(2,2,3,'Quiero aprender programación','PENDIENTE','2026-11-25 14:00:00',NULL,NULL,NULL);

INSERT INTO inscripciones
(id_inscripcion,id_curso,id_participante,id_solicitud,estado,creditos_acordados,
 creditos_retenidos,asistencia_confirmada,fecha_inscripcion,fecha_finalizacion)
VALUES
(1,1,1,1,'COMPLETADO',2.00,0,1,'2026-11-21 12:05:00','2026-12-10 12:00:00');

INSERT INTO cuentas_creditos (id_cuenta,id_usuario,saldo,saldo_retenido) VALUES
(1,1,10.00,0.00),
(2,2,8.00,0.00),
(3,3,5.00,0.00),
(4,4,0.00,0.00);

INSERT INTO movimientos_creditos
(id_movimiento,id_cuenta,id_curso,id_inscripcion,tipo,monto,referencia_key,descripcion,realizado_por,fecha_movimiento)
VALUES
(1,1,1,1,'RESERVA',2.00,'reserve:1:1','Retención al aceptar la inscripción',2,'2026-11-21 12:05:00'),
(2,1,1,1,'DEBITO',2.00,'settle-debit:1:1','Créditos transferidos al instructor',2,'2026-12-10 12:01:00'),
(3,2,1,1,'CREDITO',2.00,'settle-credit:1:1','Créditos recibidos por impartir el curso',2,'2026-12-10 12:01:00');

INSERT INTO evaluaciones
(id_evaluacion,id_inscripcion,id_curso,id_autor,id_evaluado,tipo,puntuacion,comentario,observaciones,fecha_evaluacion)
VALUES
(1,1,1,2,1,'INSTRUCTOR_A_PARTICIPANTE',5,'Participó y completó las actividades','Excelente participación','2026-12-10 12:10:00'),
(2,1,1,1,2,'PARTICIPANTE_A_INSTRUCTOR',5,'Explicó muy bien los temas','Curso recomendado','2026-12-10 12:15:00');

INSERT INTO favoritos_cursos (id_usuario,id_curso) VALUES
(3,2),(1,2);

INSERT INTO auditoria_administrativa
(id_auditoria,id_administrador,accion,entidad,id_entidad,detalle,direccion_ip,fecha_accion)
VALUES
(1,4,'CREAR_ADMIN','usuarios','4',
 json_object('rol','SUPER_ADMIN','origen','carga de datos de demostración'),
 '127.0.0.1','2026-11-01 08:05:00');

INSERT INTO notificaciones
(id_notificacion,id_usuario,titulo,mensaje,tipo,referencia_tipo,referencia_id,leida,fecha_creacion)
VALUES
(1,1,'Curso finalizado','Tu curso Introducción al diseño gráfico ha finalizado.','CURSO_FINALIZADO','curso',1,0,'2026-12-10 12:02:00'),
(2,3,'Solicitud enviada','Tu solicitud está pendiente de revisión.','SOLICITUD_PENDIENTE','solicitud',2,0,'2026-11-25 14:00:00');
`;
