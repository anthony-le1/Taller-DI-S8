// Diapositiva 39 - factorial.js
function factorial(n) {
  if (!Number.isInteger(n) || n < 0) return null;
  let f = 1;
  for (let i = 2; i <= n; i++) f *= i;
  return f;
}

const n = Number(prompt("Ingrese un entero no negativo para factorial:"));
const res = factorial(n);
if (res === null) alert("Entrada inválida");
else alert(`${n}! = ${res}`);
