//ejercicio 4: mensaje segun la hora//
var hora = parseInt(prompt("Ingresa la hora del día (0-23):"));

if (hora >= 0 && hora < 12) {
    document.write("Buenos días");
} else if (hora >= 12 && hora < 18) {
    document.write("Buenas tardes");
} else if (hora >= 18 && hora < 24) {
    document.write("Buenas noches");
} else {
    document.write("Hora inválida");
}
