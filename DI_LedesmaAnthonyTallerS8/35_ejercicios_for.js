// Diapositiva 35 - ejercicios_for.js

// 1) Mostrar números del 1 al 10
function unoAlDiez() {
  let out = "";
  for (let i = 1; i <= 10; i++) out += i + " ";
  console.log("1..10:", out.trim());
}

// 2) Mostrar solo pares del 1 al 20
function paresUnoVeinte() {
  let out = "";
  for (let i = 2; i <= 20; i += 2) out += i + " ";
  console.log("Pares 1..20:", out.trim());
}

// 3) Sumar 1..100
function sumaUnoCien() {
  let s = 0;
  for (let i = 1; i <= 100; i++) s += i;
  console.log("Suma 1..100 =", s);
}

// 4) Pedir 5 números y mostrar promedio (usa prompt)
function promedio5() {
  let s = 0;
  for (let i = 0; i < 5; i++) {
    const n = Number(prompt(`Ingrese número ${i + 1} de 5:`));
    s += (Number.isNaN(n) ? 0 : n);
  }
  alert("Promedio: " + (s / 5));
}

// 5) Mostrar la tabla de multiplicar que el usuario elija
function tablaMultiplicar() {
  const n = Number(prompt("¿De qué número quieres la tabla?"));
  let out = "";
  for (let i = 1; i <= 10; i++) out += `${n} x ${i} = ${n * i}\n`;
  alert(out);
}

// 6) Contar cuántas vocales tiene una palabra
function contarVocales() {
  const palabra = prompt("Ingrese una palabra:");
  let contador = 0;
  for (const ch of palabra.toLowerCase()) {
    if ("aeiouáéíóúü".includes(ch)) contador++;
  }
  alert(`Vocales: ${contador}`);
}

// 7) Validar 10 números positivos reales (si negativo o letra, pedir de nuevo) y sumar
function diezPositivosYSumar() {
  let suma = 0, cont = 0;
  while (cont < 10) {
    const val = prompt(`Ingrese número positivo (${cont + 1}/10):`);
    const n = Number(val);
    if (!Number.isFinite(n) || n < 0) {
      alert("Valor inválido. Ingrese un número positivo.");
      continue;
    }
    suma += n;
    cont++;
  }
  alert(`Suma total: ${suma}`);
}

// 8) Crear cadena invertida (invertir texto)
function invertirCadena() {
  const s = prompt("Ingrese una cadena:");
  let inv = "";
  for (let i = s.length - 1; i >= 0; i--) inv += s[i];
  alert(`Invertida: ${inv}`);
}
