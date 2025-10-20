const character = document.getElementById('character');


let isTouching = false;


character.ontouchstart = (e) => {
    e.preventDefault();

    isTouching = true;
    character.style.transform = 'rotate(-90deg)'
}

character.ontouchmove = (e) => {
    e.preventDefault();

    if (isTouching) {
        e.preventDefault();
    }
}

character.ontouchend = () => {
    isTouching = false;
    character.style.transform = 'rotate(0deg)'
}