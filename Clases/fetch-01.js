//http://197.175.153.160.host.secureserver.net:3300/colores/011111

var request = new XMLHttpRequest();

request.open('GET', 'http://197.175.153.160.host.secureserver.net:3300/colores/11111', true);
request.send(null);

request.onreadystatechange = function (state) {
    if (request.readyState === 4) {
        var resp = request.response;
        var respObj = JSON.parse(resp);
        console.log(respObj);
    }
}