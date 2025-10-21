const piece = document.querySelectorAll('.piece')


let isDragging = false;
let activeElement = null;
let offset = { x: 0, y: 0 };

piece.forEach(piece => {
    piece.addEventListener('touchstart', dragStart);
});

document.addEventListener('touchmove', dragging);
document.addEventListener('touchend', dragEnd);



function dragStart(e) {

    e.preventDefault();

    const touch = e.touches[0];


    activeElement = e.currentTarget;
    isDragging = true;

    activeElement.style.position = 'absolute';
    activeElement.style.zIndex = '1000';

    const cPlace = activeElement.getBoundingClientRect();

    offset = {
        x: touch.clientX - cPlace.left,
        y: touch.clientY - cPlace.top
    };
}

function dragging(e) {
    if (!isDragging || !activeElement) return;

    const touch = e.touches[0];

    const newX = touch.clientX - offset.x;
    const newY = touch.clientY - offset.y;

    activeElement.style.left = `${newX}px`;
    activeElement.style.top = `${newY}px`;


}

function dragEnd() {
    if (!activeElement) return;
    isDragging = false;
    activeElement = null;
}


