//ejercicio 6: mensaje del semaforo//
var color = prompt("Ingresa el color del semáforo (verde, rojo, amarillo):").toLowerCase();

if (color === "verde") {
    document.write("Puede avanzar");
} else if (color === "rojo") {
    document.write("Debe detenerse");
} else if (color === "amarillo") {
    document.write("Precaución, reduzca la velocidad");
} else {
    document.write("Color inválido");
}