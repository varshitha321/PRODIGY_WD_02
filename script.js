let display = document.getElementById("display");

let startBtn = document.getElementById("start");
let pauseBtn = document.getElementById("pause");
let resetBtn = document.getElementById("reset");
let lapBtn = document.getElementById("lap");

let laps = document.getElementById("laps");

let milliseconds = 0;
let seconds = 0;
let minutes = 0;

let timer = null;
let running = false;

function updateDisplay(){

    display.textContent =
    `${String(minutes).padStart(2,'0')}:` +
    `${String(seconds).padStart(2,'0')}:` +
    `${String(milliseconds).padStart(2,'0')}`;
}

function stopwatch(){

    milliseconds++;

    if(milliseconds === 100){
        milliseconds = 0;
        seconds++;
    }

    if(seconds === 60){
        seconds = 0;
        minutes++;
    }

    updateDisplay();
}

startBtn.addEventListener("click",()=>{

    if(!running){

        timer = setInterval(stopwatch,10);

        running = true;
    }
});

pauseBtn.addEventListener("click",()=>{

    clearInterval(timer);

    running = false;
});

resetBtn.addEventListener("click",()=>{

    clearInterval(timer);

    running = false;

    milliseconds = 0;
    seconds = 0;
    minutes = 0;

    laps.innerHTML = "";

    updateDisplay();
});

lapBtn.addEventListener("click",()=>{

    if(running){

        let li = document.createElement("li");

        li.textContent =
        `Lap ${laps.children.length + 1}: ${display.textContent}`;

        laps.prepend(li);
    }
});

updateDisplay();