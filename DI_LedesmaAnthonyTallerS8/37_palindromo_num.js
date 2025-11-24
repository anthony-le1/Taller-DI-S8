// Diapositiva 37 - palindromo_num.js
const numStr = prompt("Ingrese un número:");
const original = numStr.replace(/\D/g, ""); // solo dígitos
let inverso = "";
for (let i = original.length - 1; i >= 0; i--) inverso += original[i];

if (original === "") alert("No ingresó dígitos.");
else if (original === inverso) alert("Es palíndromo");
else alert("No es palíndromo");
