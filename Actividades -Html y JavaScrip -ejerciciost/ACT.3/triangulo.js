//2.clasificacion de triangulos
var lado1 = prompt("INGRESA LA LONGITUS DEL PRIMER LADO");
var lado2 = prompt("INGRESA LA LONGITUD DEL SEGUNDO LADO");
var lado3 = prompt("INGRESE LA LONGITUD DEL TERCER LADO");
if (lado1 === lado2 && lado2 === lado3) {
    alert("El triángulo es equilátero.");
} else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) {
    document.write("El triángulo es isósceles.");
} else {
    document.write("El triángulo es escaleno.");
}

