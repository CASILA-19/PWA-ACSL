let img = document.getElementById('img')
fetch('MHR.png')
    .then(res => res.blob())
    .then((imagen) => {
        var imgPath = URL.createObjectURL(imagen)
        console.log(imgPath);
        
        img.src = imgPath;
    })