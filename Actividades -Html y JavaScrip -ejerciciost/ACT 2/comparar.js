// 4.Comparar dos numeros
var numero1 = Number(prompt("Ingresa el primer número:"));
var numero2 = Number(prompt("Ingresa el segundo número:"));

if (numero1 > numero2) {
    document.write("El número mayor es: " + numero1);
} else if (numero2 > numero1) {
    document.write("El número mayor es: " + numero2);
} else {
    document.write("Ambos números son iguales.");
}

