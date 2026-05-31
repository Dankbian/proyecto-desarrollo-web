const index = (req, res, next) => {
    try {
        // renderiza la pagina principal del sistema
        res.render('home/index');
    } catch (err) {
        // manda errores al middleware general
        next(err);
    }
};

module.exports = {
    index
};
