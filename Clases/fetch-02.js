document.getElementById('fetchButton').addEventListener('click', function() {
    const brandNumber = document.getElementById('brandNumber').value;
    if (!brandNumber) {
        alert('Por favor ingrese un número de marca.');
        return;
    }
    fetch(`http://197.175.153.160.host.secureserver.net:3300/marcas/${brandNumber}`)
        .then(response => response.json())
        .then(data => {
            displayBrand(data);
        })
        .catch(error => console.error(error));
});

function displayBrand(data) {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = ''; // Clear previous results

    const brandTitle = document.createElement('h2');
    brandTitle.textContent = `Marca: ${data.nombre}`;
    resultDiv.appendChild(brandTitle);

    const table = document.createElement('table');
    table.style.border = '1px solid black';
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    ['ID', 'Nombre', 'Marca', 'Código'].forEach(header => {
        const th = document.createElement('th');
        th.textContent = header;
        headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    data.lineas.forEach(linea => {
        const row = document.createElement('tr');
        const cells = [linea.id, linea.nombre, linea.marca, linea.codigo];
        cells.forEach(cellData => {
            const td = document.createElement('td');
            td.textContent = cellData;
            row.appendChild(td);
        });
        tbody.appendChild(row);
    });
    table.appendChild(tbody);

    resultDiv.appendChild(table);
}