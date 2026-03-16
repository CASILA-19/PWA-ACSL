//clone
fetch('https://swapi.dev/api/people/40')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(console.log());