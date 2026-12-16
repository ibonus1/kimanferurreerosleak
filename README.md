<p align="center">
  <img src="KIMANFER/IMG/logo.jpg" alt="Logo KIMANFER" width="420">
</p>

<h1 align="center">KIMANFER · Compro Oro</h1>

<p align="center"><strong>Systems &amp; Technology Group</strong></p>

<p align="center">
  Plataforma web de una cadena de joyerías de oro, con base de datos propia y una API REST que conecta ambas partes.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/MariaDB-10.4-003545?style=for-the-badge&logo=mariadb&logoColor=white" alt="MariaDB">
  <img src="https://img.shields.io/badge/Node.js-API-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express-REST-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
</p>

---

## 👋 Bienvenido

Este repositorio contiene el **reto de Bases de Datos y Desarrollo Web** de 1.º de ASIR. Hemos creado la web de **KIMANFER**, una cadena de joyerías de oro con tiendas en Navarra, y su base de datos **`urreaerostendut`** (del euskera *urrea erosten dut*, "compro oro").

La web muestra información real de la base de datos: productos, ventas y mejores clientes. Para eso, una **API hecha con Node.js** recibe las peticiones de la web, ejecuta las consultas SQL y devuelve los datos en JSON.

## ✨ Qué incluye

- 🗄️ **Base de datos completa**: 9 tablas relacionadas, con claves primarias y foráneas y datos de prueba coherentes.
- 🔎 **27 consultas SQL**: filtros, funciones de agregado, `GROUP BY`, `HAVING`, `INNER JOIN` y `LEFT JOIN`.
- 🔐 **Usuarios y roles** con el principio de mínimo privilegio.
- 🔌 **API REST** con Node.js y Express, que devuelve los datos en formato JSON.
- 🌐 **Web** en HTML, CSS y JavaScript que muestra los datos de la API.

## 🌐 Páginas de la web

| Página | Qué ofrece |
|---|---|
| **Inicio** (`index.html`) | Presentación de la empresa y accesos a productos y tiendas |
| **Productos** (`productos.html`) | Catálogo de lingotes, monedas, pulseras y otras piezas de oro |
| **Tiendas** (`tiendas.html`) | Listado de tiendas con buscador por ciudad o localidad |
| **Datos** (`api.html`) | Productos, ventas y mejores clientes leídos en directo de la base de datos a través de la API |
| **Artículo** (`articulo.html`) | Qué factores marcan el precio del oro, tabla de purezas y calculadora de tasación rápida |
| **Perfil** (`perfil.html`) | Formulario con los datos del usuario |

## 🏗️ Cómo funciona

```mermaid
flowchart LR
    A[Navegador<br>api.html] -- "fetch: pide datos" --> B[API REST<br>Node.js + Express<br>puerto 3000]
    B -- "consulta SQL<br>(usuario web)" --> C[(MariaDB<br>urreaerostendut)]
    C -- "filas" --> B
    B -- "JSON" --> A
```

1. La página `api.html` pide los datos a la API con `fetch`.
2. La API se conecta a MariaDB con el usuario `web` (solo lectura) y ejecuta la consulta.
3. La API devuelve las filas en JSON y la página las coloca en tablas.

## 📁 Estructura del repositorio

```
kimanferurreerosleak/
├── README.md                → Esta presentación
├── .gitignore               → Evita subir node_modules
└── KIMANFER/                → Todo el reto
    ├── index.html           → Página de inicio
    ├── productos.html       → Catálogo de productos
    ├── tiendas.html         → Buscador de tiendas
    ├── api.html             → Datos de la empresa leídos de la API
    ├── articulo.html        → Artículo sobre el oro y calculadora de tasación
    ├── perfil.html          → Perfil de usuario
    ├── KIMANFER.css         → Estilos
    ├── KIMANFER.js          → JavaScript de la web (buscador, calculadora, perfil)
    ├── IMG/                 → Imágenes y logo
    ├── api/
    │   └── api.js           → API REST (Node.js + Express)
    └── sql/
        ├── bdd_del_reto.sql                     → Creación de la BD y las tablas
        ├── datos_del_reto.sql                   → Datos de prueba
        ├── consultas_del_reto.sql               → Consultas de selección y filtrado
        ├── consultas_del_reto_agrupaciones.sql  → Funciones y agrupaciones
        ├── consultas_joins_del_reto.sql         → Consultas con JOIN
        └── usuarios_del_reto.sql                → Usuarios, roles y privilegios
```

## 🗄️ La base de datos

| Tabla | Qué guarda |
|---|---|
| `Cliente` | Datos de los clientes |
| `Compra` | Cada compra, con su fecha y su total |
| `detalle_compra` | Los productos de cada compra |
| `Producto` | Joyas, lingotes y monedas: tipo, pureza, peso y precio |
| `Tienda` | Las tiendas, con su dirección y sus coordenadas |
| `Guarda` | Qué productos hay en cada tienda (relación N:M) |
| `Empleado` | Los trabajadores de cada tienda |
| `Turno` | Los turnos de los empleados |
| `Tasacion` | Las tasaciones oficiales de los productos |

### Usuarios y privilegios

| Usuario | Rol | Puede hacer |
|---|---|---|
| `gerente` | `rol_admin` | Todo, pero solo en la base de datos `urreaerostendut` |
| `dependiente1` | `rol_dependiente` | Consultar todo y registrar clientes y compras, desde la red local |
| `web` | `rol_web` | Solo consultar (`SELECT`). Es el que usa la API |

## 🚀 Cómo ponerlo en marcha

### Requisitos
- [XAMPP](https://www.apachefriends.org/es/) (MariaDB)
- [Node.js](https://nodejs.org/) (versión LTS)
- MySQL Workbench (o cualquier cliente SQL)

### 1. Crear la base de datos
1. Arranca **MySQL** en el Panel de Control de XAMPP.
2. En Workbench, con el usuario `root`, ejecuta en este orden los scripts de la carpeta `KIMANFER/sql`:
   1. `bdd_del_reto.sql`
   2. `datos_del_reto.sql`
   3. `usuarios_del_reto.sql`

### 2. Arrancar la API
```bash
cd KIMANFER/api
npm install mysql2 express cors
node api
```
Tiene que aparecer:
```
API escuchando en http://localhost:3000/api/test
Conectado a la base de datos urreaerostendut
```
> Deja esa ventana abierta: si la cierras, la API se para.

### 3. Abrir la web
Abre `KIMANFER/api.html` en el navegador y verás los datos de la base de datos.

## 🔌 Rutas de la API

| Ruta | Devuelve |
|---|---|
| `GET /api/test` | Productos de más de 500 €, del más caro al más barato |
| `GET /api/ventas` | Ventas por tipo de producto en el segundo semestre |
| `GET /api/clientes` | Mejores clientes (más de 1500 € gastados) |

Ejemplo de respuesta de `/api/test`:
```json
[
  { "descripcion": "Lingote de oro de inversión 50 g", "tipo": "lingote", "precio": "5400.00" },
  { "descripcion": "Moneda 50 pesos mexicanos", "tipo": "moneda", "precio": "4100.00" }
]
```

## 👥 Equipo

| Nombre | GitHub |
|---|---|
| Daymer Pineda | [@usuario](https://github.com/srdaynestroxx) |
| Asier Martinez | [@usuario](https://github.com/usuario) |
| Asier Gonzales | [@usuario](https://github.com/asiergonza-19) |
| Ibon Fernandez | [@usuario](https://github.com/ibonus1) |


---

<p align="center">
  Proyecto académico · 1.º ASIR · Bases de Datos (RA4) · 2026
</p>
