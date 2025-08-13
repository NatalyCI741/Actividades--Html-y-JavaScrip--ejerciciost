var contraseñacorreta= "secreto";
var contraseñaIngresada = prompt("Ingresa la contraseña:");
if (contraseñaIngresada === contraseñacorreta) {
    document.write("contraseña correcta. Acceso concedido.<br>");
} else {
    document.write("contraseña incorreta. Acceso denegado.<br>");
}