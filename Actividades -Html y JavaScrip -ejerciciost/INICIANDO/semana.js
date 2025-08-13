var  dia = parseInt(prompt("Ingresa un número del 1 al 7 para conocer el día de la semana:"));
switch (dia) {
  case 1:
    alert("Lunes feliz inicio de semana");
    break;
  case 2:
    alert("Martes segundo dia de la semana");
    break;
  case 3:
    alert("Miércoles mitad de semana");
    break;
  case 4:
    alert("Jueves casi viernes");
    break;
  case 5:
    alert("Viernes inicio de fin de semana");
    break;
  case 6:
    alert("Sábado fin de semana");
    break;
  case 7:
    alert("Domingo descanso");
    break;
  default:
    alert("Número inválido. Ingresa un número entre 1 y 7.");
}