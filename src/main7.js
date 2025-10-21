const light = document.getElementById('lightToggle');



function lightToggle(e) {

    e.preventDefault();

    if (light.classList.contains('on')) {
        light.classList.remove('on');
        light.textContent = 'off';
        light.classList.add('off');
    } else {
        light.classList.remove('off');
        light.textContent = 'on';
        light.classList.add('on');
    }
}



light.ontouchmove = lightToggle;
