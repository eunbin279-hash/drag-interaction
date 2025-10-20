let isDragging = false;
let offset = { x: 0, y: 0 };

document.ontouchmove = dragging;
document.ontouchend = dragEnd;

function dragging(e) {

    e.preventDefault();

    isDragging = true;
    if (!isDragging) return;

    const touch = e.touches[0];

    const newElement = document.createElement('div');

    newElement.className = 'trail-marker';

    document.body.appendChild(newElement);

    newElement.style.position = 'absolute'
    newElement.style.left = `${touch.clientX}px`
    newElement.style.top = `${touch.clientY}px`

}

function dragEnd() {
    isDragging = false;
}