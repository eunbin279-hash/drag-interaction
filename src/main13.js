const cat = document.getElementById('cat');
const dropContainer = document.getElementById('dropContainer');
const img_cat = document.getElementById('img_cat');

let activeElement = null;
let offset = { x: 0, y: 0 };

cat.addEventListener('touchstart', dragStart);
document.addEventListener('touchmove', dragging);
document.addEventListener('touchend', dragEnd);


function dragStart(e) {
    e.preventDefault();
    const touch = e.touches[0];
    activeElement = e.currentTarget;

    activeElement.style.position = 'absolute';
    activeElement.style.zIndex = '1000';

    const rect = activeElement.getBoundingClientRect();
    offset = {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
    };
}

function dragging(e) {
    if (!activeElement) return;

    e.preventDefault();
    const touch = e.touches[0];

    activeElement.style.left = `${touch.clientX - offset.x}px`;
    activeElement.style.top = `${touch.clientY - offset.y}px`;
}

function dragEnd(e) {
    if (!activeElement) return;

    const touch = e.changedTouches[0];
    const dropTarget = document.elementFromPoint(touch.clientX, touch.clientY);

    if (dropTarget.id === dropContainer.id || img_cat.id) {

        img_cat.style.display = 'block';

    }

    activeElement = null;
}