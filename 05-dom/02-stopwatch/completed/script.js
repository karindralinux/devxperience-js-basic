// Ambil elemen DOM
const display = document.getElementById("display");
const millisecondsDisplay = document.getElementById("milliseconds");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsContainer = document.getElementById("laps");

// Variabel timer
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCount = 0;

// Helper untuk format waktu
const formatTime = (milliseconds) => {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const ms = Math.floor((milliseconds % 1000) / 10);

  const timeString = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  const msString = String(ms).padStart(2, "0") + "0";

  return { timeString, msString };
};

// Update tampilan
const updateDisplay = () => {
  const currentTime = Date.now();
  elapsedTime = currentTime - startTime;
  const { timeString, msString } = formatTime(elapsedTime);
  
  display.textContent = timeString;
  millisecondsDisplay.textContent = msString;
};

// Mulai timer
const startTimer = () => {
  if (!isRunning) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateDisplay, 10);
    isRunning = true;

    // Update status tombol
    startBtn.disabled = true;
    stopBtn.disabled = false;
    lapBtn.disabled = false;
    startBtn.classList.add("opacity-50", "cursor-not-allowed");
    stopBtn.classList.remove("opacity-50", "cursor-not-allowed");
    lapBtn.classList.remove("opacity-50", "cursor-not-allowed");
  }
};

// Berhenti timer
const stopTimer = () => {
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;

    // Update status tombol
    startBtn.disabled = false;
    stopBtn.disabled = true;
    lapBtn.disabled = true;
    startBtn.classList.remove("opacity-50", "cursor-not-allowed");
    stopBtn.classList.add("opacity-50", "cursor-not-allowed");
    lapBtn.classList.add("opacity-50", "cursor-not-allowed");
  }
};

// Reset timer
const resetTimer = () => {
  clearInterval(timerInterval);
  startTime = 0;
  elapsedTime = 0;
  isRunning = false;
  lapCount = 0;

  display.textContent = "00:00:00";
  millisecondsDisplay.textContent = "000";
  lapsContainer.innerHTML = "";

  // Update status tombol
  startBtn.disabled = false;
  stopBtn.disabled = true;
  lapBtn.disabled = true;
  startBtn.classList.remove("opacity-50", "cursor-not-allowed");
  stopBtn.classList.add("opacity-50", "cursor-not-allowed");
  lapBtn.classList.add("opacity-50", "cursor-not-allowed");
};

// Rekam lap
const recordLap = () => {
  if (isRunning) {
    lapCount++;
    const { timeString, msString } = formatTime(elapsedTime);
    const fullTime = `${timeString}.${msString}`;

    const lapElement = document.createElement("div");
    lapElement.className = "flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-200";
    lapElement.innerHTML = `
      <span class="font-semibold text-gray-700">Lap ${lapCount}</span>
      <span class="font-mono text-purple-600">${fullTime}</span>
    `;

    lapsContainer.insertBefore(lapElement, lapsContainer.firstChild);
  }
};

// Event listener
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", recordLap);

// Shortcut keyboard
document.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    event.preventDefault();
    if (isRunning) {
      stopTimer();
    } else {
      startTimer();
    }
  } else if (event.code === "KeyR") {
    resetTimer();
  } else if (event.code === "KeyL" && isRunning) {
    recordLap();
  }
});

// Inisialisasi status tombol
stopBtn.classList.add("opacity-50", "cursor-not-allowed");
lapBtn.classList.add("opacity-50", "cursor-not-allowed");
