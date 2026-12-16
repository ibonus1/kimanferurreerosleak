/* =========================================
   API REST - URREA EROSTEN DUT (web KIMANFER)
   Recibe las peticiones de la web, hace la consulta
   en la base de datos y devuelve las filas en formato JSON.
   Se arranca con: node api
========================================= */

// Módulos que hemos instalado con npm install mysql2 express cors
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// cors permite que la página api.html pida datos a la API aunque esté en otro puerto
app.use(cors());


//establecer parámetros de conexión
// Usamos el usuario "web", que solo tiene permiso de SELECT (mínimo privilegio).
// Ponemos 127.0.0.1 y no localhost porque MariaDB escucha en IPv4.
const conexion = mysql.createConnection({
    host: '127.0.0.1',
    user: 'web',
    password: 'web123',
    database: 'urreaerostendut'
});

conexion.connect(function (error) {
    if (error) {
        console.log('Error al conectar con la base de datos: ' + error.message);
    } else {
        console.log('Conectado a la base de datos urreaerostendut');
    }
});


/* =========================================
   RUTA PRINCIPAL: /api/test  (consulta C1)
   Productos de más de 500 €, del más caro al más barato
========================================= */
app.get('/api/test', function (req, res) {

    //seleccionar los datos a mostrar
    const sql = 'SELECT descripcion, tipo, precio FROM Producto WHERE precio > 500 ORDER BY precio DESC';

    conexion.query(sql, function (error, filas) {
        if (error) {
            res.status(500).json({ error: error.message });
        } else {
            res.json(filas);
        }
    });
});


/* =========================================
   RUTA: /api/ventas  (consulta C9)
   Ventas por tipo de producto en el segundo semestre, solo las de más de 1000 €
========================================= */
app.get('/api/ventas', function (req, res) {

    const sql = 'SELECT p.tipo, SUM(d.cantidad) AS unidades_vendidas, SUM(d.precio * d.cantidad) AS facturacion ' +
        'FROM Compra co ' +
        'INNER JOIN detalle_compra d ON co.idCompra = d.id_compra ' +
        'INNER JOIN Producto p ON d.id_producto = p.idProducto ' +
        "WHERE co.fecha BETWEEN '2026-07-01' AND '2026-12-31' " +
        'GROUP BY p.tipo ' +
        'HAVING SUM(d.precio * d.cantidad) > 1000 ' +
        'ORDER BY facturacion DESC';

    conexion.query(sql, function (error, filas) {
        if (error) {
            res.status(500).json({ error: error.message });
        } else {
            res.json(filas);
        }
    });
});


/* =========================================
   RUTA: /api/clientes  (consulta C10)
   Mejores clientes: los que han gastado más de 1500 €
========================================= */
app.get('/api/clientes', function (req, res) {

    const sql = 'SELECT c.nombre, c.apellidos, COUNT(co.idCompra) AS num_compras, SUM(co.total) AS gasto_total ' +
        'FROM Cliente c ' +
        'INNER JOIN Compra co ON c.idCliente = co.idCliente ' +
        'GROUP BY c.idCliente, c.nombre, c.apellidos ' +
        'HAVING SUM(co.total) > 1500 ' +
        'ORDER BY gasto_total DESC';

    conexion.query(sql, function (error, filas) {
        if (error) {
            res.status(500).json({ error: error.message });
        } else {
            res.json(filas);
        }
    });
});


// Arrancamos el servidor en el puerto 3000
app.listen(3000, function () {
    console.log('API escuchando en http://localhost:3000/api/test');
});
