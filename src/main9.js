const colorBox = document.getElementById('colorBox');


let isDragging = false;
colorBox.ontouchstart = () => {
    isDragging = true;
};

colorBox.ontouchmove = (e) => {
    e.preventDefault();
    if (!isDragging) return;

    if (colorBox.classList.contains('pink')) {
        colorBox.classList.remove('pink');
        colorBox.className = 'blue';
        colorBox.textContent = 'blue';
    } else {
        colorBox.classList.remove('blue');
        colorBox.className = 'pink';
        colorBox.textContent = 'pink';
    }
}

colorBox.ontouchend = () => {
    isDragging = false;
}