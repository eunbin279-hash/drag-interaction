const container = document.getElementById('videoSpace');
const fill = document.getElementById('videoFill');
const handle = document.getElementById('videoHandle');

let isTouching = false;
let playbackInterval;

const DURATION = 60;
let currentTime = 0;

function updateBarPosition(ratio) {
    const timelinePercent = ratio * 100;
    let safePercent = Math.min(100, Math.max(0, timelinePercent));

    fill.style.width = `${safePercent}%`;
    handle.style.left = `calc(${safePercent}% - 10px)`;
}

function startPlayback() {
    clearInterval(playbackInterval);

    playbackInterval = setInterval(() => {
        if (currentTime < DURATION) {
            currentTime += 1;
            const progressRatio = currentTime / DURATION;
            updateBarPosition(progressRatio);
        } else {
            clearInterval(playbackInterval);
            console.log("재생 완료!");
        }
    }, 1000);
}

function updateTimeline(e) {
    const containerSize = container.getBoundingClientRect();
    const touchX = e.touches[0].clientX;
    let relativeX = touchX - containerSize.left;

    if (relativeX < 0) {
        relativeX = 0;
    }
    if (relativeX > containerSize.width) {
        relativeX = containerSize.width;
    }

    const timelineRatio = relativeX / containerSize.width;

    updateBarPosition(timelineRatio);
    currentTime = timelineRatio * DURATION;
}

container.ontouchstart = (e) => {
    e.preventDefault();
    isTouching = true;
    clearInterval(playbackInterval);
    updateTimeline(e);
};

container.ontouchmove = (e) => {
    if (isTouching) {
        e.preventDefault();
        updateTimeline(e);
    }
}

container.ontouchend = () => {
    isTouching = false;
    startPlayback();
}

startPlayback();