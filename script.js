// ================= DOM Elements =================
let edit = document.querySelector(".edit input");
let editIcon = document.querySelector(".edit i");
let timer = document.querySelector(".timer");
let focusBtn = document.querySelector(".focus");
let shortBreakBtn = document.querySelector(".short-Break");
let longBreakBtn = document.querySelector(".Long-Break");
// let play = document.querySelector(".play");
let pause = document.querySelector(".pause");
let reset = document.querySelector(".reset");

// ================= Timer Variables =================
let timerInterval;
let currentTime = 25 * 60;
let selectedModeTime = 25 * 60;
let isRunning = false;
let focusCount = 0;

// ================= Alarm Sound =================
let alarmSound = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg");

alarmSound.onerror = function () {
    console.warn("Alarm sound failed to load.");
};

// ================= EDIT TASK =================
editIcon.addEventListener("click", function () {
    edit.focus();
    edit.select();
});

edit.addEventListener("input", function () {
    localStorage.setItem("editValue", edit.value);
});

window.addEventListener("load", function () {
    let savedValue = localStorage.getItem("editValue");
    if (savedValue) edit.value = savedValue;
    timer.textContent = formatTime(currentTime);
});

// ================= MODE BUTTONS =================
focusBtn.addEventListener("click", () => setMode(25 * 60, focusBtn));
shortBreakBtn.addEventListener("click", () => setMode(5 * 60, shortBreakBtn));
longBreakBtn.addEventListener("click", () => setMode(15 * 60, longBreakBtn));

function setMode(time, button) {
    clearInterval(timerInterval);
    isRunning = false;

    selectedModeTime = time;
    currentTime = time;
    timer.textContent = formatTime(currentTime);

    setActive(button);

    startTimer(); // 👈 Auto start here
}

// ================= ACTIVE BUTTON =================
function setActive(activeBtn) {
    [focusBtn, shortBreakBtn, longBreakBtn].forEach(btn =>
        btn.classList.remove("active")
    );
    activeBtn.classList.add("active");
}


// ================= PAUSE =================
pause.addEventListener("click", function (e) {
    e.preventDefault();
    clearInterval(timerInterval);
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        pause.className = "fas fa-play play";
    }
    else {
        startTimer();
        pause.className = "fas fa-pause pause";

    }
});


// ================= RESET =================
reset.addEventListener("click", function (e) {
    e.preventDefault();
    clearInterval(timerInterval);
    currentTime = selectedModeTime;
    timer.textContent = formatTime(currentTime);
    isRunning = false;
});

// ================= AUTO SWITCH =================
function autoSwitch() {
    if (selectedModeTime === 25 * 60) {
        focusCount++;

        if (focusCount % 4 === 0) {
            setMode(15 * 60, longBreakBtn);
        } else {
            setMode(5 * 60, shortBreakBtn);
        }
    } else {
        setMode(25 * 60, focusBtn);
    }
}

// ================= TIMER FLASH =================
function flashTimer() {
    timer.style.animation = "pulse 0.5s ease";
    setTimeout(() => {
        timer.style.animation = "";
    }, 500);
}

// ================= FORMAT TIME =================
function formatTime(seconds) {
    let mins = Math.floor(seconds / 60);
    let secs = seconds % 60;

    return `${mins.toString().padStart(2, "0")}:${secs
        .toString()
        .padStart(2, "0")}`;
}

// ================= BACKGROUND SWITCHER =================
let imageIcon = document.querySelector(".fa-image");
let imageBtn = imageIcon ? imageIcon.parentElement : null;

let backgrounds = [
    "src/a.jpg",
    "src/c.jpg",
    "src/d.jpg",
    "src/f.jpg",
    "src/j.jpg",
    "src/h.jpg",
    "src/i.jpg",
    "src/k.jpg",
    "src/l.jpg",
    "src/m.jpg",
    "src/n.jpg",
    "src/o.jpg",
    "src/p.jpg",
    "src/q.jpg",
    "src/r.jpg",
];

let bgIndex = 0;

function setBackground(index) {
    document.body.style.backgroundImage = `url(${backgrounds[index]})`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.transition = "background 0.5s ease";
}

if (imageBtn) {
    imageBtn.addEventListener("click", function (e) {
        e.preventDefault();
        bgIndex = (bgIndex + 1) % backgrounds.length;
        setBackground(bgIndex);
    });
}
function startTimer() {
    if (isRunning) return;

    isRunning = true;

    timerInterval = setInterval(function () {
        if (currentTime > 0) {
            currentTime--;
            timer.textContent = formatTime(currentTime);
        } else {
            clearInterval(timerInterval);
            isRunning = false;
            alarmSound.play().catch(() => { });
            flashTimer();
            autoSwitch();
        }
    }, 1000);
}
// Set default background on load
setBackground(bgIndex);