// Diapositiva 38 - figuras_multiples.js

// 1) Múltiplos del número ingresado (por ejemplo, hasta 10 términos)
function multiplos(n, cantidad = 10) {
  let out = "";
  for (let i = 1; i <= cantidad; i++) out += `${n * i} `;
  console.log(`Los primeros ${cantidad} múltiplos de ${n}: ${out.trim()}`);
}

// 2) Imprimir cuadrado de asteriscos (lado n)
function cuadradoAsteriscos(n) {
  let out = "";
  for (let i = 0; i < n; i++) {
    out += "*".repeat(n) + "\n";
  }
  console.log(out);
}

// 3) Imprimir triángulo de asteriscos (base n)
function trianguloAsteriscos(n) {
  let out = "";
  for (let i = 1; i <= n; i++) {
    out += "*".repeat(i) + "\n";
  }
  console.log(out);
}
