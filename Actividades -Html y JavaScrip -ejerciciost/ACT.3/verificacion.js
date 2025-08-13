//ejercicio 1: Verificacion de notas/
var nota = prompt("INGRESA UNA NOTA ENTRE O Y 5:");
if (nota >= 0 && nota <= 5) {
    if (nota >= 0 && nota <= 5) {
        if (nota < 3) {
            document.write("Perdió.");
        } else if (nota >= 3 && nota < 4) {
            document.write("Aprobado básico.");
        } else if (nota >= 4 && nota <= 4.7) {
            document.write("Aprobado alto.");
        } else {
            document.write("Aprobado superior.");
        }
    } else {
        document.write("Nota no válida.");
    }
}
