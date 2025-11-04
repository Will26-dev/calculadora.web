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

// Detectar teclas del teclado
document.addEventListener('keydown', function(event) {
    const tecla = event.key;

    // Números y operadores que aceptamos
    if (/\d/.test(tecla) || ['+', '-', '*', '/', '.', '%'].includes(tecla)) {
        agregar(tecla);
    }
    // Enter para calcular
    else if (tecla === 'Enter') {
        calcular();
    }
    // Backspace para borrar
    else if (tecla === 'Backspace') {
        borrar();
    }
    // Escape para limpiar pantalla
    else if (tecla === 'Escape') {
        limpiar();
    }
});
