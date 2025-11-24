// Diapositiva 46 - ejemplos_string.js
const s = "Hola Mundo";

console.log("Length:", s.length);
console.log("substring(0,4):", s.substring(0, 4));
console.log("mayúsculas:", s.toUpperCase());
console.log("concat:", s.concat("!!!"));
console.log("split por espacio:", s.split(" "));
console.log("indexOf 'Mundo':", s.indexOf("Mundo"));
console.log("slice(5):", s.slice(5));
console.log("replace:", s.replace("Mundo", "JS"));
console.log("includes 'Hola'?:", s.includes("Hola"));
