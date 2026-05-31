const multer = require('multer');
const path = require('path');

const extensionesPermitidas = ['.png', '.jpg', '.jpeg', '.pdf', '.doc', '.docx'];

const tiposPermitidos = [
    'image/png',
    'image/jpeg',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // guardamos los archivos dentro de public/uploads
        cb(null, path.join(__dirname, '../public/uploads'));
    },

    filename: (req, file, cb) => {
        // generamos nombre unico pa que no se repitan archivos
        const extension = path.extname(file.originalname).toLowerCase();
        const nombreArchivo = `evidencia_${Date.now()}_${Math.round(Math.random() * 100000)}${extension}`;

        cb(null, nombreArchivo);
    }
});

const fileFilter = (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    if (!extensionesPermitidas.includes(extension)) {
        return cb(new Error('extension de archivo no permitida'), false);
    }

    if (!tiposPermitidos.includes(file.mimetype)) {
        return cb(new Error('tipo de archivo no permitido'), false);
    }

    cb(null, true);
};

const uploadFile = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

module.exports = uploadFile;
