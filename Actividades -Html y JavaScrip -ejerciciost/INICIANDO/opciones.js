var edad = prompt("Ingresa tu edad");
if( edad <= 12) {
    document.write("Eres un niño.<br>");
} else if ( edad >= 13 && edad <=17 ) { 
    document.write("Eres un adolecente.<br>");
}else  {
    document.write("Eres un adulto.<br>");
}