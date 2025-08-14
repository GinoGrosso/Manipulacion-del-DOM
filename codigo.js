//1- Agregar a la tarjeta, el atributo "class" con el valor "card"
let tarjeta = document.querySelector('.tarjeta');
if (tarjeta) {
    tarjeta.classList.add('card');
}
//2- Agregar a la imagen, el atributo "src" con el valor "https://www.youtube.com/img/desktop/yt_1200.png"
let elemento = document.querySelector('img');
elemento.setAttribute('src', 'https://www.youtube.com/img/desktop/yt_1200.png');

//3- Quitarle al titulo la clase que le está dando un formato feo
let titulo = document.querySelector('h1');
titulo.classList.remove('titulo-feo');

//4- Chequear si el link a youtube posee o no el atributo href
let linkYoutube = document.querySelector('a');
if (linkYoutube.hasAttribute('href')) {
    console.log('El link a YouTube tiene el atributo href.');
}

//5- Obtener el href del link a wikipedia y mostrarlo por consola
let linkWikipedia = document.getElementById('link_wikipedia');
if (linkWikipedia) {
    console.log(linkWikipedia.getAttribute('href'));
}

document.addEventListener('DOMContentLoaded', function() {
    const tarjeta = document.getElementById('tarjeta');

    tarjeta.style.backgroundColor = '#dcdcdc';
    tarjeta.style.borderRadius = '20px';
    tarjeta.style.border = '2px solid rgb(172, 172, 172)';
    tarjeta.style.padding = '20px';
    tarjeta.style.width = '80%';
    tarjeta.style.margin = '50px auto';

    tarjeta.style.display = 'flex';
    tarjeta.style.alignItems = 'center';

    const col1 = tarjeta.querySelector('.col-1');
    const col2 = tarjeta.querySelector('.col-2');

    col1.style.width = '30%';
    col1.style.padding = '10px';

    col2.style.width = '70%';
    col2.style.padding = '25px';

    const logo = document.getElementById('logo');
    logo.setAttribute('src', 'https://www.youtube.com/img/desktop/yt_1200.png');
    logo.style.width = '100%';
    logo.style.height = 'auto';
    logo.style.display = 'block';


});