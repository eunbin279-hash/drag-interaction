const container = document.getElementById('volumeSpace');
const fill = document.getElementById('volumeFill');
const handle = document.getElementById('volumeHandle');

let isTouching = false;

container.ontouchstart = (e) => {
    isTouching = true;
    updateVolume(e);
};

container.ontouchmove = (e) => {
    e.preventDefault();

    if (isTouching) {
        updateVolume(e);
    }
}

container.ontouchend = (e) => {
    isTouching = false;
}

function updateVolume(e) {
    const containerSize = container.getBoundingClientRect();

    const touchX = e.touches[0].clientX;
    let relativeX = touchX - containerSize.left;

    const volumeRatio = relativeX / containerSize.width;

    const volumePercent = volumeRatio * 100;

    fill.style.width = `${volumePercent}%`;

    handle.style.left = `calc(${volumePercent}% - 10px)`;
}