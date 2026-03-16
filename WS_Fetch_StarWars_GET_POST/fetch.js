// Función para cargar la imagen
function cargarImagen() {
    let img = document.getElementById('img');
    fetch('IMG_OWK.webp')
        .then(res => res.blob())
        .then((imagen) => {
            var imgPath = URL.createObjectURL(imagen);
            console.log(imgPath);
            img.src = imgPath;
        })
        .catch(error => console.error('Error al cargar imagen:', error));
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    cargarImagen();
});

// Obtener datos de personaje de Star Wars y extraer información relevante
fetch('https://swapi.dev/api/people/10')
    .then(response => response.json())
    .then(data => {
        console.log('Tipo de dato de birth_year:', typeof data.birth_year);
        
        // Extraer solo nombre, edad y género
        const personajeExtraido = {
            name: data.name,
            age: data.birth_year,
            gender: data.gender
        };
        
        console.log('Datos extraídos:', personajeExtraido);
        console.log('Tipo de dato de age extraído:', typeof personajeExtraido.age);
        
        // Enviar datos al servidor POST
        enviarDatosPOST(personajeExtraido)
            .then(respuesta => {
                console.log('Respuesta del servidor:', respuesta);
                // Mostrar resultado en el HTML
                mostrarResultado(personajeExtraido, respuesta);
            });
    })
    .catch(error => console.error('Error al obtener datos:', error));

// Función para enviar datos vía POST
function enviarDatosPOST(persona) {
    let options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(persona)
    };
    
    return fetch('http://197.175.153.160.host.secureserver.net:49001/persona', options)
        .then(response => response.json());
}

// Función para mostrar resultado en el HTML
function mostrarResultado(personaje, respuesta) {
    const divPersona = document.getElementById('persona');
    divPersona.innerHTML = `
        <h2>Datos del Personaje de Star Wars</h2>
        <p><strong>Nombre:</strong> ${personaje.name}</p>
        <p><strong>Edad:</strong> ${personaje.age}</p>
        <p><strong>Género:</strong> ${personaje.gender}</p>
        <h3>Respuesta del servidor:</h3>
        <pre>${JSON.stringify(respuesta, null, 2)}</pre>
    `;
}