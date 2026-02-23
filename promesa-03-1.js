function caminar(frase, tiempo = 3000) {
    const promesa = new Promise(function (resolve, reject) {

        setTimeout(() => {
            reject(frase);
        }, tiempo);
    });

    return promesa
}
function correr(frase, tiempo = 2000) {
    const promesa = new Promise(function (resolve, reject) {
        setTimeout(() => {
            resolve(frase);
        }, tiempo);
    });

    return promesa
}
const array = [caminar("Estoy caminando..."), correr("Estoy corriendo...")]
Promise.race(array)
    .then((resultado) => {
        console.log(resultado);
    })
