if (navigator.serviceWorker) {
    console.log('Service Worker está disponible en el navegador');
    navigator.serviceWorker.register('/sw.js');
}   