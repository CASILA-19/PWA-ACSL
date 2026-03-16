function caminar(frase, tiempo = 2000) {
    const promesa = new Promise(function (resolve, reject) {

        setTimeout(() => {
            console.log(frase);
            resolve(frase);
        }, tiempo);
    });

    return promesa
}
function correr(frase, tiempo = 1000) {
    const promesa = new Promise(function (resolve, reject) {
        setTimeout(() => {
            console.log(frase);
            resolve(frase);
        }, tiempo);
    });

    return promesa
}
/* 
caminar("Estoy caminandooo...")
    .then(() => caminar("Estoy caminandooo..."))
    .then(() => caminar("Estoy caminandooo..."))
    .then(() => caminar("Estoy caminandooo..."))
    .then(() => correr("Estoy corriendo..."))
    .then(() => correr("Estoy corriendo..."))
    .then(() => correr("Estoy corriendo..."))
    .then(() => correr("Estoy corriendo..."))
 */
const array = [caminar("Estoy caminando..."), correr("Estoy corriendo..."), correr("Estoy corriendo..."), correr("Estoy corriendo...")]
Promise.all(array)
    .then((resultados) => {
        console.log(resultados);
    })
