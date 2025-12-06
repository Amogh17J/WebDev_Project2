let timeLeft = 0;
let timer = null;

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

const timeInput = document.getElementById("timeInput"); 
const minsInput = document.getElementById("minsInput"); 
const hrsInput = document.getElementById("hrsInput");

const showTime = document.getElementById("showTime");
const beepSound = document.getElementById("beepSound");



function formatTime(totalSeconds) {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    const h = String(hrs).padStart(2, "0");
    const m = String(mins).padStart(2, "0");
    const s = String(secs).padStart(2, "0");

    return h + ":" + m + ":" + s;
}

function playBeep() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = "sine";       
    oscillator.frequency.value = 600; 

    gainNode.gain.value = 0.2;       

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();

    
    oscillator.stop(audioCtx.currentTime + 2);
}


startBtn.addEventListener("click", () => {

    if (timeLeft === 0) {
        const hrs = Number(hrsInput.value) || 0;
        const mins = Number(minsInput.value) || 0;
        const secs = Number(timeInput.value) || 0;

        timeLeft = hrs * 3600 + mins * 60 + secs;

        if (timeLeft <= 0) {
            alert("Enter a valid time!");
            return;
        }
    }

   
    showTime.textContent = "Time: " + formatTime(timeLeft);

    
    if (timer !== null) return;

   
    timer = setInterval(() => {
        timeLeft--;
        showTime.textContent = "Time: " + formatTime(timeLeft);

        if (timeLeft <= 0) {
            clearInterval(timer);
            timer = null;

            
            playBeep();

            showFinishNotification();
            alert("Timer finished")
        }
    }, 1000);
});



stopBtn.addEventListener("click", () => {
    if (timer !== null) {
        clearInterval(timer);
        timer = null;
    }
});



resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;

    hrsInput.value = "";
    minsInput.value = "";
    timeInput.value = "";

    timeLeft = 0;
    showTime.textContent = "Time: --";

    
    beepSound.pause();
    beepSound.currentTime = 0;
});



function showFinishNotification() {
    if (Notification.permission === "granted") {
        new Notification("Timer finished!");
    } else {
        Notification.requestPermission().then(permission => {
            if (permission === "granted") {
                new Notification("Timer finished!");
            }
        });
    }
}
