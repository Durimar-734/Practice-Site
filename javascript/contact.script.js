const btn = document.getElementById("audio-launch-pause");
const audio = document.getElementById("a-vot-i-ya");

btn.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
    }
});