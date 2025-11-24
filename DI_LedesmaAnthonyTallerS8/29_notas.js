// Diapositiva 29 - notas.js
const notaStr = prompt("Ingrese una nota (1-10):");
const nota = Number(notaStr);

if (!Number.isInteger(nota) || nota < 1 || nota > 10) {
  alert("Nota inválida");
} else if (nota <= 4) {
  alert("Insuficiente");
} else if (nota <= 6) {
  alert("Regular");
} else if (nota <= 8) {
  alert("Bueno");
} else {
  alert("Excelente");
}
