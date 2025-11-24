// Diapositiva 65 - json_ejemplo.js
const jsonTexto = '{"nombre":"María","edad":28,"ciudad":"Cuenca"}';
const obj = JSON.parse(jsonTexto);
console.log("Objeto:", obj);
const nuevoJson = JSON.stringify(obj);
console.log("JSON:", nuevoJson);
