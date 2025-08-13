//5.Números primos del 1 al 20
for (var num = 2; num <= 20; num++) {
    var esPrimo = true;
    for (var i = 2; i < num; i++) {
        if (num % i === 0) {
            esPrimo = false;
            break;
        }
    }
    if (esPrimo) {
        document.write(num + " es un número primo.<br>");
    }
}
