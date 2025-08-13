//3.Contar cuántas veces aparece la letra "a" en una cadena de texto
var texto = "JavaScript es asombroso";
var contador = 0;
for (var i = 0; i < texto.length; i++) {
    if (texto[i] === 'a') {
        contador++;
    }
}
document.write("La letra 'a' aparece " + contador + " veces.<br>");
