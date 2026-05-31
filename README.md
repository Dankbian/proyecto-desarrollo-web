# ProyectoFinal - Lagoon Company Support

Sistema web de soporte al cliente desarrollado con Node.js, Express, EJS, MySQL/MariaDB y arquitectura MVC.

La aplicación permite registrar tickets de soporte, consultar tickets registrados, ver el detalle de cada ticket, subir archivos de evidencia y visualizar indicadores generales en un dashboard.

## 1. Requisitos previos

Antes de ejecutar el proyecto, se debe tener instalado:

- Node.js
- npm
- MySQL o MariaDB
- Navegador web actualizado

## 2. Instalar dependencias

Desde la raíz del proyecto, ejecutar:

    npm install

Este comando instala las dependencias necesarias del proyecto.

Dependencias principales usadas:

- express
- ejs
- dotenv
- mysql2
- multer

Dependencia de desarrollo:

- nodemon

## 3. Configurar archivo .env

En la raíz del proyecto se debe crear un archivo llamado:

    .env

El archivo debe tener la siguiente estructura:

    SERVER_PORT=3000
    NODE_ENV=development

    DB_HOST=localhost
    DB_DATABASE=proyectofinal
    DB_USER=proyectofinal_user
    DB_PASSWORD=tu_password

El valor de DB_PASSWORD debe coincidir con la contraseña asignada al usuario de la base de datos.

Ejemplo:

    SERVER_PORT=3000
    NODE_ENV=development

    DB_HOST=localhost
    DB_DATABASE=proyectofinal
    DB_USER=proyectofinal_user
    DB_PASSWORD=tu_password

Importante:

El archivo .env contiene credenciales reales, por lo que no debe subirse a repositorios públicos.

El archivo .env.example se incluye como referencia para saber qué variables necesita el proyecto.

## 4. Crear la base de datos

Entrar a MySQL o MariaDB con un usuario administrador.

En MariaDB puede usarse:

    sudo mariadb

En MySQL puede usarse:

    mysql -u root -p

Dentro de MySQL/MariaDB, ejecutar el script bd.sql.

Si estás ubicado en la carpeta del proyecto, puedes usar:

    source bd.sql;

Si no funciona, usar la ruta completa del archivo:

    source /ruta/completa/ProyectoFinal/bd.sql;

Ejemplo:

    source /home/ander/escola/desarrollo-web/ProyectoFinal/ProyectoFinal/bd.sql;

El script bd.sql crea la base de datos proyectofinal y las tablas necesarias del sistema.

## 5. Crear usuario de base de datos

Después de crear la base de datos, crear el usuario que usará la aplicación.

Dentro de MySQL/MariaDB, ejecutar:

    DROP USER IF EXISTS 'proyectofinal_user'@'localhost';

    CREATE USER 'proyectofinal_user'@'localhost'
    IDENTIFIED BY 'tu_password';

    GRANT SELECT, INSERT, UPDATE, DELETE
    ON proyectofinal.*
    TO 'proyectofinal_user'@'localhost';

    FLUSH PRIVILEGES;

    SHOW GRANTS FOR 'proyectofinal_user'@'localhost';

La contraseña usada en CREATE USER debe ser la misma que se coloque en el archivo .env.

Ejemplo:

    DB_USER=proyectofinal_user
    DB_PASSWORD=tu_password

No se recomienda usar el usuario root para conectar la aplicación con la base de datos.

## 6. Crear carpeta de archivos subidos

El sistema guarda los archivos adjuntos de los tickets en:

    public/uploads/

Si la carpeta no existe, crearla con:

    mkdir -p public/uploads

Para comprobar que los archivos se están guardando, después de crear un ticket con evidencia se puede ejecutar:

    ls -l public/uploads/

## 7. Ejecutar la aplicación

Para ejecutar la aplicación en modo desarrollo:

    npm run dev

Si el proyecto usa el script start, también puede ejecutarse con:

    npm start

Si se desea ejecutar directamente con Node.js:

    npm run normal

La aplicación quedará disponible en:

    http://localhost:3000

## 8. Acceder al sistema

Rutas principales:

Página principal:

    http://localhost:3000/

Crear ticket:

    http://localhost:3000/tickets/create

Consultar tickets:

    http://localhost:3000/tickets

Dashboard:

    http://localhost:3000/dashboard

Detalle de un ticket:

    http://localhost:3000/tickets/id_del_ticket

Ejemplo:

    http://localhost:3000/tickets/1

## 9. Flujo básico de uso

1. Entrar a la página principal.
2. Ir a Crear Ticket.
3. Llenar el formulario.
4. Adjuntar un archivo de evidencia.
5. Enviar el ticket.
6. Revisar que el ticket aparezca en la lista de tickets.
7. Abrir el detalle del ticket.
8. Verificar que aparezca el enlace del archivo adjunto.
9. Revisar que el archivo exista físicamente en public/uploads/.
10. Revisar que el dashboard muestre los indicadores.

## 10. Estructura principal del proyecto

    ProyectoFinal/
    ├── controllers/
    ├── data/
    ├── middlewares/
    ├── models/
    ├── routes/
    ├── views/
    ├── public/
    │   ├── css/
    │   ├── js/
    │   ├── img/
    │   └── uploads/
    ├── .env.example
    ├── bd.sql
    ├── package.json
    ├── package-lock.json
    ├── README.md
    └── index.js

## 11. Archivos importantes

index.js

Archivo principal de la aplicación. Configura Express, EJS, archivos estáticos, rutas y middleware de errores.

data/datacontext.js

Archivo encargado de crear el pool de conexiones con MySQL/MariaDB usando mysql2.

models/ticket.js

Modelo que realiza las consultas a la base de datos para crear tickets, consultar tickets, obtener indicadores y guardar datos de archivos adjuntos.

controllers/ticketController.js

Controlador encargado de recibir solicitudes, llamar al modelo y renderizar las vistas correspondientes.

routes/ticketRoutes.js

Archivo donde se definen las rutas de tickets, creación, consulta, detalle y dashboard.

middlewares/uploadFile.js

Middleware que usa Multer para recibir archivos, validar extensión, validar tipo MIME, limitar tamaño y guardar archivos en public/uploads/.

views/

Carpeta con las vistas EJS del sistema.

public/css/styles.css

Hoja de estilos principal.

public/js/main.js

Archivo JavaScript del frontend. Incluye validaciones, drag and drop de archivos y fetch para actualizar información sin recargar toda la página.

public/img/

Carpeta para imágenes usadas en la interfaz del sitio.

public/uploads/

Carpeta donde se guardan los archivos adjuntos enviados por los usuarios.

## 12. Notas importantes

- La base de datos debe llamarse proyectofinal.
- El usuario de la aplicación debe llamarse proyectofinal_user.
- El archivo .env debe configurarse antes de ejecutar la aplicación.
- El archivo .env no debe entregarse con credenciales reales en repositorios públicos.
- El archivo .env.example sí debe incluirse como referencia.
- La carpeta public/uploads/ debe existir para que se puedan guardar archivos.
- Las imágenes decorativas del sitio deben colocarse en public/img/.
- Los archivos subidos por usuarios se guardan en public/uploads/.
- El formulario de creación de ticket debe usar enctype="multipart/form-data" para permitir subida de archivos.
- El input de archivo debe llamarse archivo-evidencia para coincidir con Multer.
- La aplicación no debe conectarse a la base de datos usando root.

## 13. Comandos rápidos

Instalar dependencias:

    npm install

Crear carpeta de archivos subidos:

    mkdir -p public/uploads

Ejecutar aplicación:

    npm run dev

O también:

    npm start

Entrar a MariaDB:

    sudo mariadb

Crear base de datos desde el script:

    source bd.sql;

Crear usuario de aplicación:

    DROP USER IF EXISTS 'proyectofinal_user'@'localhost';

    CREATE USER 'proyectofinal_user'@'localhost'
    IDENTIFIED BY 'tu_password';

    GRANT SELECT, INSERT, UPDATE, DELETE
    ON proyectofinal.*
    TO 'proyectofinal_user'@'localhost';

    FLUSH PRIVILEGES;

## 14. Verificación final del funcionamiento

Para comprobar que el sistema funciona correctamente:

1. Ejecutar la aplicación con npm run dev.
2. Entrar a http://localhost:3000.
3. Abrir http://localhost:3000/tickets/create.
4. Crear un ticket con archivo adjunto.
5. Confirmar que redirige a /tickets.
6. Confirmar que el ticket aparece en la lista.
7. Abrir el detalle del ticket.
8. Confirmar que aparece el enlace para ver el archivo.
9. Confirmar que el archivo existe en public/uploads/ usando:

    ls -l public/uploads/

10. Abrir el dashboard en:

    http://localhost:3000/dashboard

Si todo lo anterior funciona, el sistema está listo para ejecutarse y usarse.
