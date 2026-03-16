document.addEventListener('DOMContentLoaded', () => {
    let div = document.getElementById('persona');
    fetch('persona1.html')
        .then(response => response.text())
        .then((html) => {
            div.innerHTML = html;
        })
        .catch(console.log);
}); 

//2 URLS una para post y otra para get, dar la posibilidad de que si se da people/1 
// 1.  este objeto con nombre edad y genero se debe enviar a la otra URl para crear 