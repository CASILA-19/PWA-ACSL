self.addEventListener('fetch', (event) => {
    if (event.request.url.includes('css')) {
        let resp = new Response(
            `
            body{
                background-color: red;
                color: white;
            }
            `,
            {
                headers: {
                    'Content-Type': 'text/css'
                }
            }
        );
        event.respondWith(resp);
    } else {
        event.respondWith(fetch(event.request));
    }
});