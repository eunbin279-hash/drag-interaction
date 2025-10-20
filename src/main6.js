const apple = document.querySelectorAll('.apple');
const basket = document.getElementById('basket');
const result = document.getElementById('result');

let isDragging = false;
let activeElement = null;
let offset = { x: 0, y: 0 };
let initialPosition = { x: 0, y: 0 };

apple.forEach(apple => {
    apple.addEventListener('touchstart', dragStart);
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

    initialPosition = {
        x: cPlace.left,
        y: cPlace.top
    }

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

    const applePoint = activeElement.getBoundingClientRect();
    const basketPoint = basket.getBoundingClientRect();

    const gotApple = (
        applePoint.left < basketPoint.right &&
        applePoint.right > basketPoint.left &&
        applePoint.top < basketPoint.bottom &&
        applePoint.bottom > basketPoint.top
    );

    if (gotApple) {
        console.log('수확성공!');
        result.textContent = '수확 성공!';
    } else {
        activeElement.style.left = `${initialPosition.x}px`;
        activeElement.style.top = `${initialPosition.y}px`;
        activeElement.style.zIndex = '';
        if (result) {
            result.textContent = '수확 실패... 다시 한 번!'

        }

        isDragging = false;
        activeElement = null;
    }
}

