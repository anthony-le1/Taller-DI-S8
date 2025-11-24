// Diapositiva 63 - try_catch.js
try {
  const s = prompt("Ingrese un número entero:");
  const n = parseInt(s, 10);
  if (Number.isNaN(n)) throw new Error("No es número entero");
  alert(`Número parseado: ${n}`);
} catch (e) {
  alert("Error: " + e.message);
} finally {
  console.log("Operación finalizada");
}
