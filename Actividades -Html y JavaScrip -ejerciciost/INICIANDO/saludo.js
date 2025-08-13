// Saludo
var saludo = function() {
    document.write("Hola Programador JavaScript<br><br>");
};
saludo();

// Resultado de la suma de dos números
var resultado = function(a, b) {
    return a + b;
};
var suma = resultado(20, 56);
document.write("El resultado de la suma fija es: " + suma + "<br><br>");

// Ingresar números y sumarlos
function sumar(a, b) {
    return a + b;
}

var num1 = prompt("Ingresa el primer número");
var num2 = prompt("Ingresa el segundo número");

num1 = parseFloat(num1);
num2 = parseFloat(num2);

var resultado = sumar(num1, num2);

document.write("El resultado de la suma ingresada es: " + resultado + "<br><br>");

// Evaluar edad
function evaluarEdad(edad) {
    if (edad >= 18) {
        return "Mayor de edad";
    } else {
        return "Menor de edad";
    }
}

document.write("Evaluación de edad: ");
document.write("Persona 1: " + evaluarEdad(20) + "<br> ");  
document.write("Persona 2: " + evaluarEdad(15) + "<br>"); 

