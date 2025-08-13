//2.contar Hasta Cero
function contarHastaCero(n) {
    if (n < 0) return;
    document.write(n + "<br>");
    contarHastaCero(n - 1);
}
contarHastaCero(5);

