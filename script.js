// 1. Capturamos TODOS los elementos al principio (Una sola vez)
const botonSorpresa = document.getElementById('botonSorpresa');
const mensajeOculto = document.getElementById('mensajeOculto');

const pantalla1 = document.getElementById('pantalla1');
const pantalla2 = document.getElementById('pantalla2');
const pantalla3 = document.getElementById('pantalla3');

const botonContinuar = document.getElementById('botonContinuar');
const botonPoema = document.getElementById('botonPoema');
const botonVolver = document.getElementById('botonVolver');

// 2. Acción de la primera sorpresa
botonSorpresa.addEventListener('click', function() {
    mensajeOculto.classList.remove('oculto');
    botonSorpresa.innerText = "Sorpresa :3";
    botonSorpresa.style.backgroundColor = "#ffb3c6";
    botonSorpresa.disabled = true;
});

// 3. Botón: Ir de Pantalla 1 a Pantalla 2
botonContinuar.addEventListener('click', function() {
    pantalla1.classList.remove('activa');
    pantalla1.classList.add('inactiva');
    
    pantalla2.classList.remove('inactiva');
    pantalla2.classList.add('activa');
});

// 4. Botón: Ir de Pantalla 2 a Pantalla 3 (Poemas)
botonPoema.addEventListener('click', function() {
    pantalla2.classList.remove('activa');
    pantalla2.classList.add('inactiva');
    
    pantalla3.classList.remove('inactiva');
    pantalla3.classList.add('activa');
});

// 5. Botón: Volver de Pantalla 3 a Pantalla 1 (Inicio)
botonVolver.addEventListener('click', function() {
    pantalla3.classList.remove('activa');
    pantalla3.classList.add('inactiva');
    
    // Reseteamos a la pantalla 1
    pantalla1.classList.remove('inactiva');
    pantalla1.classList.add('activa');
});