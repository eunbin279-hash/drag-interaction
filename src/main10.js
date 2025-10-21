const colorBox = document.getElementById('rgbBox');

colorBox.addEventListener('touchmove', (e) => {
    e.preventDefault();

    let calcX = e.touches[0].clientX;
    let calcY = e.touches[0].clientY;


    let redValue = Math.min(255, calcX);
    let greenValue = Math.min(255, calcY);

    colorBox.style.backgroundColor = `rgb(${redValue}, ${greenValue}, 10)`;

});