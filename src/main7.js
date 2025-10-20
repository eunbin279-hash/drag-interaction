const textBox = document.querySelector('textBox');

let isDragging = false;

document.addEventListener('touchmove', dragging);
document.addEventListener('touchend', dragEnd);

