const text = document.getElementById('textBigger');


let isDragging = false;
let index = 0;

text.ontouchstart = () => {
    isDragging = true;
};

text.ontouchmove = (e) => {
    e.preventDefault();
    if (!isDragging) return;

    const newSize = Math.floor(Math.random() * 200) + 50;
    text.style.fontSize = `${newSize}px`;
}

text.ontouchend = () => {
    isDragging = false;
}