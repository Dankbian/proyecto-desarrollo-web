const ticket = require('../models/ticket');

// muestra el formulario para registrar un ticket
const createForm = (req, res, next) => {
    try {
        res.render('tickets/create');
    } catch (err) {
        next(err);
    }
};

// guarda un ticket nuevo en la base de datos
const create = async (req, res, next) => {
    try {
        const ticketId = await ticket.create({
            nombre_solicitante: req.body.nombre_solicitante,
            correo_solicitante: req.body.correo_solicitante,
            titulo: req.body.titulo,
            descripcion: req.body.descripcion,
            prioridad: req.body.prioridad
        });

        if (req.file) {
            await ticket.createFile({
                id_ticket: ticketId,
                nombre_original: req.file.originalname,
                nombre_guardado: req.file.filename,
                ruta: `/uploads/${req.file.filename}`,
                tipo_mime: req.file.mimetype,
                tamano: req.file.size
            });
        }

        res.redirect('/tickets');
    } catch (err) {
        next(err);
    }
};

// muestra todos los tickets registrados
const list = async (req, res, next) => {
    try {
        const items = await ticket.list();

        res.render('tickets/index', {
            tickets: items
        });
    } catch (err) {
        next(err);
    }
};

// muestra el detalle de un ticket
const details = async (req, res, next) => {
    try {
        const item = await ticket.getById(req.params.id);

        if (!item) {
            return res.status(404).send('ticket no encontrado');
        }

        const archivos = await ticket.getFilesByTicketId(req.params.id);

        res.render('tickets/details', {
            ticket: item,
            archivos: archivos
        });
    } catch (err) {
        next(err);
    }
};

// muestra los indicadores del sistema
const dashboard = async (req, res, next) => {
    try {
        const stats = await ticket.getStats();

        res.render('tickets/dashboard', {
            stats: stats
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createForm,
    create,
    list,
    details,
    dashboard
};
