DROP DATABASE IF EXISTS proyectofinal;

CREATE DATABASE proyectofinal
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE proyectofinal;

CREATE TABLE ticket (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre_solicitante VARCHAR(100) NOT NULL,
    correo_solicitante VARCHAR(120) NOT NULL,
    titulo VARCHAR(120) NOT NULL,
    descripcion TEXT NOT NULL,
    prioridad ENUM('baja', 'media', 'alta') NOT NULL DEFAULT 'media',
    estado ENUM('abierto', 'en_proceso', 'cerrado') NOT NULL DEFAULT 'abierto',
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE archivo_ticket (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    id_ticket INT UNSIGNED NOT NULL,
    nombre_original VARCHAR(255) NOT NULL,
    nombre_guardado VARCHAR(255) NOT NULL,
    ruta VARCHAR(255) NOT NULL,
    tipo_mime VARCHAR(100) NOT NULL,
    tamano INT UNSIGNED NOT NULL,
    fecha_subida TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_ticket) REFERENCES ticket(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

CREATE TABLE seguimiento_ticket (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    id_ticket INT UNSIGNED NOT NULL,
    comentario TEXT NOT NULL,
    estado_anterior ENUM('abierto', 'en_proceso', 'cerrado') NULL,
    estado_nuevo ENUM('abierto', 'en_proceso', 'cerrado') NOT NULL,
    fecha_seguimiento TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_ticket) REFERENCES ticket(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);
