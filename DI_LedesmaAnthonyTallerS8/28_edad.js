// Diapositiva 28 - edad.js
const edadStr = prompt("Ingrese la edad:");
const edad = Number(edadStr);

if (Number.isNaN(edad) || edad < 0) {
  alert("Edad inválida");
} else if (edad < 18) {
  alert("Menor de edad");
} else if (edad <= 64) {
  alert("Adulto");
} else {
  alert("Adulto mayor");
}
