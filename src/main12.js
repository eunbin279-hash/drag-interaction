const object = document.querySelectorAll('.listObject');

let isDragging = false;
let nowItem = null;
let offset = { x: 0, y: 0 };



object.forEach(object => {
    object.addEventListener('touchstart', dragStart);
});
document.addEventListener('touchmove', dragging, { passive: false });
document.addEventListener('touchend', dragEnd);


function dragStart(e) {
    e.preventDefault();

    const touch = e.touches[0];

    nowItem = e.currentTarget;
    isDragging = true;

    nowItem.classList.add('dragging');


    const rect = nowItem.getBoundingClientRect();

    offset = {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
    };



}

function dragging(e) {

    if (!isDragging || !nowItem) return;

    e.preventDefault();

    const touch = e.touches[0];

    const newX = touch.clientX - offset.x;
    const newY = touch.clientY - offset.y;

    nowItem.style.left = `${newX}px`;
    nowItem.style.top = `${newY}px`;


}

function dragEnd(e) {

    if (!nowItem) return;

    e.preventDefault();

    const touch = e.changedTouches[0];
    const dropTarget = document.elementFromPoint(touch.clientX, touch.clientY);


    if (dropTarget && dropTarget.tagName === 'DIV' && dropTarget !== nowItem) {
        const targetItem = dropTarget;

        if (targetItem.parentNode === nowItem.parentNode) {

            const targetParent = targetItem.parentNode;
            const targetNextSibling = targetItem.nextSibling;

            const nowItemParent = nowItem.parentNode;
            const nowItemNextSibling = nowItem.nextSibling;

            targetParent.insertBefore(nowItem, targetNextSibling);
            nowItemParent.insertBefore(targetItem, nowItemNextSibling);
        }
    }

    nowItem.classList.remove('dragging');
    isDragging = false;
    nowItem = null;

}

