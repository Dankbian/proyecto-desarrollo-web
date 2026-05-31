const express = require('express');
const dotenv = require('dotenv');
const path = require('path');

const homeRouter = require('./routes/home');
const ticketRouter = require('./routes/ticketRoutes');
const errorHandler = require('./middlewares/errorhandler');

const app = express();

// cargamos variables del archivo .env
dotenv.config();

// puerto del servidor, si no existe usa 3000 pa no morir
const PORT = process.env.SERVER_PORT || 3000;

// configuramos ejs como motor de vistas
app.set('view engine', 'ejs');

// indicamos la carpeta donde estan las vistas
app.set('views', path.join(__dirname, 'views'));

// activamos la carpeta public para css, js e imagenes
app.use(express.static(path.join(__dirname, 'public')));

// permite leer datos enviados desde formularios
app.use(express.urlencoded({ extended: true }));

// permite recibir datos json mas adelantee
app.use(express.json());

// rutas principales del sistema
app.use('/', homeRouter);
app.use('/', ticketRouter);

// ruta para paginas que no existen
app.use((req, res) => {
    res.status(404).send('pagina no encontrada');
});

// manejador general de errores
app.use(errorHandler);

// iniciamos la aplicacion
app.listen(PORT, () => {
    console.log(`aplicacion escuchando en el puerto ${PORT}`);
});
