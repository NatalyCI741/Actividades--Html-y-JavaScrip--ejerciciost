// Ejemplo: Pedir al usuario que ingrese 5 nombres
var nombres = [];
for (var i = 0; i < 5; i++) { //incremento la i++//
 //inicilizacion//  //condicion//
    var nombre = prompt("Ingresa un nombre:");
    nombres.push(nombre); // Agrega el nombre al arreglo
}

// Imprimir los nombres ingresados
document.write("Los nombres ingresados son:<br>");
for (var i = 0; i < nombres.length; i++) {
    document.write(nombres[i] + "<br>");
}

