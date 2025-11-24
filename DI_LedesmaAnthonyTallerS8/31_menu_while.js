// Diapositiva 31 - menu_while.js
let opcion;
do {
  opcion = prompt(
    "Menú:\n1) Suma\n2) Resta\n3) Multiplicación\n4) División\n5) Módulo\n6) Potencia\n7) Salir\nIngrese opción (1-7):"
  );

  switch (opcion) {
    case "1": {
      const a = Number(prompt("a:")); const b = Number(prompt("b:"));
      alert(`Resultado: ${a + b}`); break;
    }
    case "2": {
      const a = Number(prompt("a:")); const b = Number(prompt("b:"));
      alert(`Resultado: ${a - b}`); break;
    }
    case "3": {
      const a = Number(prompt("a:")); const b = Number(prompt("b:"));
      alert(`Resultado: ${a * b}`); break;
    }
    case "4": {
      const a = Number(prompt("a:")); const b = Number(prompt("b:"));
      alert(b === 0 ? "Error: división por 0" : `Resultado: ${a / b}`);
      break;
    }
    case "5": {
      const a = Number(prompt("a:")); const b = Number(prompt("b:"));
      alert(`Resultado: ${a % b}`); break;
    }
    case "6": {
      const a = Number(prompt("a:")); const b = Number(prompt("b:"));
      alert(`Resultado: ${Math.pow(a, b)}`); break;
    }
    case "7":
      alert("Saliendo...");
      break;
    default:
      alert("Opción inválida");
  }
} while (opcion !== "7");
