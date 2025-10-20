const container = document.getElementById('lockSpace');
const fill = document.getElementById('lockFill');
const handle = document.getElementById('lockHandle');
const lockIcon = document.getElementById('lockIcon');

const time = document.getElementById('time');
const d = new Date();

Date.textContent = `${d.getMonth()}월 ${d.getDate()}일 (${d.getDay()})`;
time.textContent = `${d.getHours()} : ${d.getMinutes()}`;

let isTouching = false;

container.ontouchstart = (e) => {
    isTouching = true;
    updateLock(e);
};

container.ontouchmove = (e) => {
    e.preventDefault();

    if (isTouching) {
        updateLock(e);
    }
}

container.ontouchend = (e) => {
    isTouching = false;
}

function updateLock(e) {
    const containerSize = container.getBoundingClientRect();

    const touchX = e.touches[0].clientX;
    let relativeX = touchX - containerSize.left;

    if (relativeX < 0) {
        relativeX = 0;
    }
    if (relativeX > containerSize.width) {
        relativeX = containerSize.width;
    }

    const lockRatio = relativeX / containerSize.width;

    const lockPercent = lockRatio * 100;

    fill.style.width = `${lockPercent}%`;

    handle.style.left = `calc(${lockPercent}% - 15px)`;

    // 자물쇠 푸는 거 //

    if (lockPercent >= 99) {
        lockIcon.innerHTML = '🔓 unlocked!'
    } else {
        lockIcon.innerHTML = '🔒 locked!'
    }
}


