
const imagenes = document.querySelectorAll('.galeria-item');
const visualizador = document.getElementById('visualizador');
const imgAmpliada = document.getElementById('img-ampliada');
const botonCerrar = document.querySelector('.cerrar');
const btnAnterior = document.querySelector('.anterior');
const btnSiguiente = document.querySelector('.siguiente');

let indiceActual = 0;


function abrirModal(index) {
    indiceActual = index;
    imgAmpliada.src = imagenes[indiceActual].src; 
    visualizador.style.display = 'flex'; 
}


imagenes.forEach((img, index) => {
    img.addEventListener('click', () => {
        abrirModal(index);
    });
});


function cambiarFoto(direccion) {
    indiceActual += direccion;
    
    
    if (indiceActual >= imagenes.length) {
        indiceActual = 0;
    }
    
    if (indiceActual < 0) {
        indiceActual = imagenes.length - 1;
    }
    
    imgAmpliada.src = imagenes[indiceActual].src;
}

btnSiguiente.addEventListener('click', () => cambiarFoto(1));
btnAnterior.addEventListener('click', () => cambiarFoto(-1));


botonCerrar.addEventListener('click', () => {
    visualizador.style.display = 'none';
});


visualizador.addEventListener('click', (e) => {
    if (e.target === visualizador) {
        visualizador.style.display = 'none';
    }
});