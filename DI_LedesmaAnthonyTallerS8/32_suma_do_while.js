// Diapositiva 32 - suma_do_while.js
let suma = 0;
let respuesta;
do {
  const nStr = prompt("Ingrese un número:");
  const n = Number(nStr);
  if (!Number.isNaN(n)) suma += n;
  else alert("Entrada no es un número, se ignora.");
  respuesta = prompt("¿Desea continuar? (s/n)").toLowerCase();
} while (respuesta === "s" || respuesta === "si");

alert(`Suma total: ${suma}`);
