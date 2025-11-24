// Diapositiva 62 - forin_forof.js
const obj = {a: 1, b: 2, c: 3};
for (const key in obj) {
  console.log(key, obj[key]); // for..in itera propiedades (keys)
}

const arr = [10, 20, 30];
for (const val of arr) {
  console.log(val); // for..of itera valores (elementos del iterable)
}
