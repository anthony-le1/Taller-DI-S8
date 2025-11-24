/* Diapositiva 30 - calculadora_switch.js */
const a = Number(prompt("Ingrese el primer número:"));
const b = Number(prompt("Ingrese el segundo número:"));
const opcion = prompt(
  "Elija operación:\n1) Suma\n2) Resta\n3) Multiplicación\n4) División\n5) Módulo\n6) Potencia"
);

switch (opcion) {
  case "1":
    alert(`${a} + ${b} = ${a + b}`);
    break;
  case "2":
    alert(`${a} - ${b} = ${a - b}`);
    break;
  case "3":
    alert(`${a} * ${b} = ${a * b}`);
    break;
  case "4":
    if (b === 0) alert("Error: División por 0");
    else alert(`${a} / ${b} = ${a / b}`);
    break;
  case "5":
    alert(`${a} % ${b} = ${a % b}`);
    break;
  case "6":
    alert(`${a} ^ ${b} = ${Math.pow(a, b)}`);
    break;
  default:
    alert("Opción inválida");
}
