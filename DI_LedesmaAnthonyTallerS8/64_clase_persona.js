// Diapositiva 64 - clase_persona.js
class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }
  saludar() {
    return `Hola, soy ${this.nombre} y tengo ${this.edad} años.`;
  }
}

const p = new Persona("Luis", 30);
console.log(p.saludar());
