const errorHandler = (err, req, res, next) => {
    const defaultMessage = 'ocurrio un error en el servidor';

    // en desarrollo mostramos el error para ubicarlo mas rapido
    if (process.env.NODE_ENV === 'development') {
        return res.status(err.statusCode || 500).send(`
            <h1>error del servidor</h1>
            <p>${err.message || defaultMessage}</p>
        `);
    }

    // en produccion no mostramos detalles internos
    return res.status(500).send(defaultMessage);
};

module.exports = errorHandler;
