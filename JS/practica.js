/// Carrito
let carrito = [];

const productos = {
    1: { nombre: "Coca Cola", precio: 1500 },
    2: { nombre: "Papas Fritas", precio: 1200 },
    3: { nombre: "Chocolate", precio: 1000 },
    4: { nombre: "Agua", precio: 900 }
};



 // FUNCIONES


///Mostrar productos (SALIDA)
function mostrarProductos() {
    let lista = "PRODUCTOS DISPONIBLES:\n\n";
    for (let id in productos) {
        lista += `${id} - ${productos[id].nombre} $${productos[id].precio}\n`;
    }
    alert(lista);
}

 //Agregar producto al carrito (ENTRADA + PROCESO)
function agregarProducto() {
    let idProducto = parseInt(prompt("Ingrese el NUMERO del producto que desea comprar:"));
    if (productos[idProducto]) {
        carrito.push(productos[idProducto]);
        alert(`Agregaste ${productos[idProducto].nombre} al carrito`);
        console.log("Carrito actual:", carrito);
    } else {
        alert("Producto no encontrado");
    }
}

 //Calcular total (PROCESO)
function calcularTotal() {
    let total = 0;
    for (let i = 0; i < carrito.length; i++) {
        total += carrito[i].precio;
    }
    return total;
}

 // Ejemplo de uso
mostrarProductos();
    agregarProducto();
        let totalCompra = calcularTotal();
        alert(`El total de su compra es: $${totalCompra}`);

// Ejemplo adicional de manipulación de arrays

// function kisco() {
//     alert("Bienvenido al simulador de Kiosco");

//     let continuar = true;

//     while (continuar) {
//         mostrarProductos();
//         agregarProducto();
//         continuar = confirm("¿Desea agregar otro producto?");
//     }

//     mostrarResumen();
//     alert("Gracias por su compra");
// }

//     let resumen = "RESUMEN DE SU COMPRA:\n\n";{

//     for (let i = 0; i < carrito.length; i++) {
//         resumen += `${carrito[i].nombre} - $${carrito[i].precio}\n`;
//     }       

//     resumen += `\nTOTAL A PAGAR: $${calcularTotal()}`;
//     alert(resumen);
// }



