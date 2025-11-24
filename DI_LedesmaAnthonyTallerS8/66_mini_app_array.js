// Diapositiva 66 - mini_app_array.js
function generarListaHTML(items) {
  return "<ul>" + items.map(i => `<li>${i}</li>`).join("") + "</ul>";
}

const frutas = ["Manzana", "Banana", "Pera"];
console.log(generarListaHTML(frutas));
// En HTML: document.getElementById('lista').innerHTML = generarListaHTML(frutas);
