const pantalla = document.getElementById('pantalla');

function agregar(valor) { pantalla.value += valor; }
function limpiar() { pantalla.value = ''; }
function borrar() { pantalla.value = pantalla.value.slice(0, -1); }
function calcular() {
    try { pantalla.value = eval(pantalla.value); }
    catch { pantalla.value = 'error'; setTimeout(limpiar, 1500); }
}
function porcentaje() {
    if(pantalla.value !== '') pantalla.value = eval(pantalla.value) / 100;
}
function raiz() {
    if(pantalla.value !== '') pantalla.value = Math.sqrt(eval(pantalla.value));
}
