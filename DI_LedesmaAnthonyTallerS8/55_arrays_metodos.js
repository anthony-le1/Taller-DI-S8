// Diapositiva 55 - arrays_metodos.js
let colores = ["rojo", "azul", "verde"];
colores.push("amarillo"); // agrega
console.log("push ->", colores);
const ultimo = colores.pop(); // elimina último
console.log("pop devuelve:", ultimo, "quedó:", colores);
colores.sort();
console.log("sort ->", colores);
colores.reverse();
console.log("reverse ->", colores);

colores.splice(1, 0, "naranja"); // insertar en índice 1
console.log("splice insertar ->", colores);

colores.forEach((c, i) => console.log(i, c));
