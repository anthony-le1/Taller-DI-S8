// Diapositiva 60 - splice_examples.js
let colores = ["amarillo", "naranja", "azul", "rojo", "verde"];
// eliminar dos primeros
const eliminados = colores.splice(0, 2);
console.log("eliminados:", eliminados, "quedó:", colores);

// insertar en posición 1 sin eliminar
colores.splice(1, 0, "Pepe");
console.log("insertado 'Pepe' en idx 1:", colores);

// reemplazar: partir en idx2, borrar 1, insertar "morado","violeta"
colores.splice(2, 1, "morado", "violeta");
console.log("reemplazo:", colores);
