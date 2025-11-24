// Diapositiva 34 - validar_contrasena.js
let clave;
do {
  clave = prompt("Ingrese una contraseña (mínimo 6 caracteres):");
  if (clave === null) {
    alert("Operación cancelada.");
    break;
  }
  if (clave.length < 6) alert("Contraseña demasiado corta.");
} while (clave.length < 6);

if (clave && clave.length >= 6) alert("Contraseña aceptada");
