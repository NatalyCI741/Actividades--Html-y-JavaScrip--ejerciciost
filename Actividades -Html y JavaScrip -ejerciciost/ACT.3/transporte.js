// ejercicio 5: calcula la tarifa de transporte//
var distancia = parseFloat(prompt("Ingresa la distancia en kilómetros:"));

if (distancia <= 5) {
    document.write("La tarifa es $20");
} else if (distancia > 5 && distancia <= 20) {
    document.write("La tarifa es $50");
} else if (distancia > 80) {
    document.write("La tarifa es $100");
} else {
    document.write("No hay tarifa para esa distancia");
}
