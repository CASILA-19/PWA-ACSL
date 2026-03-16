let persona = {
    name: "Andres",
    age: 22,
    gender: "male"
}

let options = {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(persona)
}
fetch('http://197.175.153.160.host.secureserver.net:49001/persona', options)
    .then(response => response.json())
    .then(console.log)
    .catch(error => console.error(error))