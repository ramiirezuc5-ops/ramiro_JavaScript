
// Array de productos (COMPONENTES DE PC)
const productos = [
    { id: 1, nombre: "Procesador Ryzen 5", precio: 180000 },
    { id: 2, nombre: "Placa de Video RTX 3060", precio: 450000 },
    { id: 3, nombre: "Memoria RAM 16GB", precio: 90000 },
    { id: 4, nombre: "Disco SSD 1TB", precio: 120000 },
    { id: 5, nombre: "Fuente 750W", precio: 110000 },
    { id: 6, nombre: "Motherboard B550", precio: 160000 }
];

// Carrito
let carrito = [];


// FUNCIONES

// Mostrar productos (SALIDA)
function mostrarProductos() {
    let lista = "COMPONENTES DISPONIBLES:\n\n";

    for (let i = 0; i < productos.length; i++) {
        lista += `${productos[i].id} - ${productos[i].nombre} $${productos[i].precio}\n`;
    }

    alert(lista);
}

// Agregar producto al carrito (ENTRADA + PROCESO)
function agregarProducto() {
    let idProducto = parseInt(prompt("Ingrese el NUMERO del componente que desea comprar:"));

    let productoEncontrado = null;

    for (let i = 0; i < productos.length; i++) {
        if (productos[i].id === idProducto) {
            productoEncontrado = productos[i];
        }
    }

    if (productoEncontrado) {
        carrito.push(productoEncontrado);
        alert(`Agregaste ${productoEncontrado.nombre} al carrito`);
        console.log("Carrito actual:", carrito);
    } else {
        alert("Producto no encontrado");
    }
}

// Calcular total (PROCESO)
function calcularTotal() {
    let total = 0;

    for (let i = 0; i < carrito.length; i++) {
        total += carrito[i].precio;
    }

    return total;
}

// Mostrar resumen (SALIDA)
function mostrarResumen() {
    if (carrito.length === 0) {
        alert("El carrito está vacío");
        return;
    }

    let mensaje = "RESUMEN DE COMPRA:\n\n";

    for (let i = 0; i < carrito.length; i++) {
        mensaje += `- ${carrito[i].nombre} $${carrito[i].precio}\n`;
    }

    let total = calcularTotal();
    mensaje += `\nTOTAL A PAGAR: $${total}`;

    alert(mensaje);
    console.log("Resumen final:", carrito, "Total:", total);
}


// FUNCIÓN PRINCIPAL

function kisco() {
    alert("Bienvenido al simulador de compra de componentes PC");

    let continuar = true;

    while (continuar) {
        mostrarProductos();
        agregarProducto();
        continuar = confirm("¿Desea agregar otro componente?");
    }

    mostrarResumen();
    alert("Gracias por su compra");
}


// EJECUCIÓN DEL PROGRAMA

kisco();


