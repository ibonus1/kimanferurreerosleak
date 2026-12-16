const PRECIO_ORO_GRAMO = 85.50;
let visitasSesion = 1;

function mostrarTexto(id, texto) {
    const el = document.getElementById(id);
    if (el) el.textContent = texto;
}

// 1. Carga de la página
window.addEventListener("load", () => {
    console.log("Web KIMANFER cargada correctamente.");
    visitasSesion++;

    const aviso = document.getElementById("cotizacion-vivo");
    if (aviso) {
        aviso.innerHTML = `💡 Cotización actual del oro (24k): <strong>${PRECIO_ORO_GRAMO.toFixed(2)} € / gramo</strong>`;
    }
});

// 2. Formulario de perfil
const formPerfil = document.getElementById("form-perfil");
if (formPerfil) {
    formPerfil.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const email = document.getElementById("email").value.trim();
        const tipo = document.getElementById("tipo").value;

        mostrarTexto("perfil-nombre-titulo", nombre);

        const msg = document.getElementById("mensaje-guardado");
        if (msg) {
            msg.textContent = `✅ Datos guardados para ${nombre} (${email}). Interés: ${tipo}.`;
            msg.style.display = "block";
        }

        alert(`¡Información de perfil actualizada correctamente, ${nombre}!`);
    });
}

// 3. Buscador de tiendas
const formBusqueda = document.getElementById("form-busqueda");
if (formBusqueda) {
    formBusqueda.addEventListener("submit", (e) => {
        e.preventDefault();
        filtrarTiendas();
    });
}

function filtrarTiendas() {
    const input = document.getElementById("busqueda");
    const texto = input ? input.value.trim().toLowerCase() : "";
    const tiendas = document.querySelectorAll(".shop");
    let resultados = 0;

    tiendas.forEach((tienda) => {
        const coincide = tienda.textContent.toLowerCase().includes(texto);
        tienda.style.display = coincide ? "grid" : "none";
        if (coincide) resultados++;
    });

    mostrarTexto("resultado-busqueda", `Se encontraron ${resultados} tienda(s) para "${texto}".`);
}

// 4. Botones de producto
document.querySelectorAll(".btn-producto").forEach((boton) => {
    boton.addEventListener("click", (e) => {
        e.preventDefault();
        const nombre = boton.dataset.nombre;
        const precio = boton.dataset.precio;
        alert(`Has seleccionado: ${nombre}\nPrecio estimado: ${precio}\nAcude a tu tienda KIMANFER más cercana para tasación.`);
    });
});

// 5. Calculadora de tasación
function calcularValorOro() {
    const gramos = parseFloat(document.getElementById("gramos-oro").value);
    const pureza = parseFloat(document.getElementById("pureza-oro").value);
    const caja = document.getElementById("resultado-tasacion");

    if (isNaN(gramos) || gramos <= 0 || isNaN(pureza)) {
        alert("Por favor, introduce un peso y una pureza válidos.");
        return;
    }

    const total = gramos * PRECIO_ORO_GRAMO * pureza;
    if (caja) {
        caja.innerHTML = `Valor estimado de tu pieza: <strong>${total.toFixed(2)} €</strong>`;
    }
}