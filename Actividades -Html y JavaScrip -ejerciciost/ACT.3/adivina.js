// ejercicio 3: Adivina el numero//
var numeroSecreto = Math.floor(Math.random() * 10) + 1;
var adivinanza = parseInt(prompt("Adivina un número entre 1 y 10:"));

if (adivinanza === numeroSecreto) {
    document.write("¡Felicidades! Adivinaste el número.");
} else {
    document.write("Lo siento, el número era " + numeroSecreto);
}
