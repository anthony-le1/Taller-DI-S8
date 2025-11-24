// Diapositiva 61 - objetos_basico.js
const persona = {
  nombre: "Ana",
  edad: 25,
  ciudad: "Quito",
  saludar() { return `Hola, soy ${this.nombre}`; }
};

console.log(persona.nombre);
console.log(persona["edad"]);
console.log(persona.saludar());
