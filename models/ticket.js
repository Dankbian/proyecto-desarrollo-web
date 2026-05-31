const pool = require('../data/datacontext');

// obtiene todos los tickets de la bd
const list = async () => {
    const [rows] = await pool.query(
        `SELECT
            id,
            nombre_solicitante,
            correo_solicitante,
            titulo,
            descripcion,
            prioridad,
            estado,
            fecha_creacion,
            fecha_actualizacion
        FROM ticket
        ORDER BY fecha_creacion DESC`
    );

    return rows;
};

// obtiene un ticket por su id
const getById = async (id) => {
    const [rows] = await pool.query(
        `SELECT
            id,
            nombre_solicitante,
            correo_solicitante,
            titulo,
            descripcion,
            prioridad,
            estado,
            fecha_creacion,
            fecha_actualizacion
        FROM ticket
        WHERE id = ?`,
        [id]
    );

    return rows[0];
};

// obtiene archivos relacionados con un ticket
const getFilesByTicketId = async (idTicket) => {
    const [rows] = await pool.query(
        `SELECT
            id,
            id_ticket,
            nombre_original,
            nombre_guardado,
            ruta,
            tipo_mime,
            tamano,
            fecha_subida
        FROM archivo_ticket
        WHERE id_ticket = ?
        ORDER BY fecha_subida DESC`,
        [idTicket]
    );

    return rows;
};

// crea un ticket nuevo en la bd
const create = async (ticket) => {
    const [result] = await pool.query(
        `INSERT INTO ticket (
            nombre_solicitante,
            correo_solicitante,
            titulo,
            descripcion,
            prioridad
        )
        VALUES (?, ?, ?, ?, ?)`,
        [
            ticket.nombre_solicitante,
            ticket.correo_solicitante,
            ticket.titulo,
            ticket.descripcion,
            ticket.prioridad
        ]
    );

    return result.insertId;
};

// guarda datos del archivo subido en la bd
const createFile = async (fileData) => {
    const [result] = await pool.query(
        `INSERT INTO archivo_ticket (
            id_ticket,
            nombre_original,
            nombre_guardado,
            ruta,
            tipo_mime,
            tamano
        )
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            fileData.id_ticket,
            fileData.nombre_original,
            fileData.nombre_guardado,
            fileData.ruta,
            fileData.tipo_mime,
            fileData.tamano
        ]
    );

    return result.insertId;
};

// obtiene datos para el dashboard
const getStats = async () => {
    const [rows] = await pool.query(
        `SELECT
            COUNT(*) AS total_tickets,
            SUM(CASE WHEN estado = 'abierto' THEN 1 ELSE 0 END) AS abiertos,
            SUM(CASE WHEN estado = 'en_proceso' THEN 1 ELSE 0 END) AS en_proceso,
            SUM(CASE WHEN estado = 'cerrado' THEN 1 ELSE 0 END) AS cerrados
        FROM ticket`
    );

    return rows[0];
};

module.exports = {
    list,
    getById,
    getFilesByTicketId,
    create,
    createFile,
    getStats
};
