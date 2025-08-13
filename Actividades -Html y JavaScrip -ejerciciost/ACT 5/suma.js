//5.suma recursiva//
function sumaRecursiva(n) {
    if (n <= 1) return n;
    return n + sumaRecursiva(n - 1);
}
document.write("Suma recursiva de 1 a 5: " + sumaRecursiva(5) + "<br>");
document.write("Suma recursiva de 1 a 10: " + sumaRecursiva(10) + "<br>");
