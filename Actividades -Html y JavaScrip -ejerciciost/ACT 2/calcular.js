// 4.Calcular descuento si el precio es mayor a 100000
var precio = Number(prompt("Ingresa el precio del producto:"));

if (precio > 100000) {
    var descuento = precio * 0.1; 
    var precioFinal = precio - descuento;
    document.write("El precio después del descuento es: " + precioFinal);
} else {
    document.write("No se aplica descuento. El precio es: " + precio);
}
