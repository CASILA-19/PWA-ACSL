/*
* @author: Andres Camilo Silva
* @code: 202010035
* @version: 1.0
* @date: 2022-02-20
* @description: Crear un narrador de historias
*/

// crear un narrador de historias
function caminar(frase, tiempo = 2000) {
    const promesa = new Promise(function (resolve, reject) {
        if (frase.includes("CASILA")) {
            reject("Error: No se puede contar una historia con CASILA");
        }
        setTimeout(() => {
            console.log(frase);
            resolve(frase);
        }, tiempo);
    });

    return promesa
}

caminar("",0)
    .then(() => caminar("En la plaza de Pamplona hay una esquina"))
    .then(() => caminar("En la esquina hay una casa"))
    .then(() => caminar("En la casa hay una alcoba"))
    .then(() => caminar("En la alcoba hay una mesa"))
    .then(() => caminar("En la mesa hay una estaca"))
    .then(() => caminar("En la estaca hay una Lora"))
    .then(() => caminar("En la Lora hay una pata"))
    .then(() => caminar("En la pata hay un dedo"))
    .then(() => caminar("En el dedo hay una uña"))
    .then(() => caminar("En la uña hay una hebra"))
    .then(() => caminar("Y en la hebra hay una aguja"))
    .then(() => caminar("La aguja en la hebra"))
    .then(() => caminar("La hebra en la uña", 800))
    .then(() => caminar("La uña en el dedo", 800))
    .then(() => caminar("El dedo en la pata", 800))
    .then(() => caminar("La pata en la lora", 800))
    .then(() => caminar("La lora en la estaca", 800))
    .then(() => caminar("La estaca en la mesa", 800))
    .then(() => caminar("La mesa en la alcoba", 800))
    .then(() => caminar("La alcoba en la casa", 800))
    .then(() => caminar("La casa en la esquina", 800))
    .then(() => caminar("La esquina en la plaza de Pamplona", 800))
    .catch(console.log);

