// Diapositiva 36 - conteo_letras.js
const palabra = prompt("Ingrese una palabra:");
const mapa = {};
for (const ch of palabra.toLowerCase()) {
  if (ch === " ") continue;
  mapa[ch] = (mapa[ch] || 0) + 1;
}
let salida = "Conteo de letras:\n";
for (const [letra, cnt] of Object.entries(mapa)) salida += `${letra}: ${cnt}\n`;
alert(salida);
