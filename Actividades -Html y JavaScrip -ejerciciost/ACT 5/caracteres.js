//3 .contar Caracteres
function contarCaracteres(cadena) {
    return cadena.replace(/\s/g, "").length;
}
document.write("Cantidad de caracteres en 'Shadow the hedgehog' es de: " + contarCaracteres("Shadow the hedgehog") + "<br>");
document.write("Cantidad de caracteres en 'Dragon ball z' es de: " + contarCaracteres("Dragon ball z") + "<br>");
