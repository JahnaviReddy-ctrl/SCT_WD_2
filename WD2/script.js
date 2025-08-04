let startTime, interval, elapsed = 0, previousLapTime = 0;
const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapTable = document.querySelector("#laps tbody");

function formatTime(ms) {
  const date = new Date(ms);
  return `${String(date.getUTCHours()).padStart(2, '0')}:` +
         `${String(date.getUTCMinutes()).padStart(2, '0')}:` +
         `${String(date.getUTCSeconds()).padStart(2, '0')}.` +
         `${String(date.getUTCMilliseconds()).padStart(3, '0')}`;
}

function updateDisplay() {
  const now = Date.now();
  display.textContent = formatTime(now - startTime + elapsed);
}

startBtn.onclick = () => {
  if (!interval) {
    startTime = Date.now();
    interval = setInterval(updateDisplay, 10);
  }
};

pauseBtn.onclick = () => {
  if (interval) {
    clearInterval(interval);
    interval = null;
    elapsed += Date.now() - startTime;
  }
};

resetBtn.onclick = () => {
  clearInterval(interval);
  interval = null;
  startTime = null;
  elapsed = 0;
  previousLapTime = 0;
  display.textContent = "00:00:00.000";
  lapTable.innerHTML = "";
};

lapBtn.onclick = () => {
  if (interval || elapsed > 0) {
    const now = Date.now();
    const totalTime = elapsed + (interval ? now - startTime : 0);
    const lapTime = totalTime - previousLapTime;
    previousLapTime = totalTime;

    const row = lapTable.insertRow(0);
    row.innerHTML = `<td>Lap ${lapTable.rows.length}</td>
                     <td>${formatTime(totalTime)}</td>
                     <td>${formatTime(lapTime)}</td>`;
  }
};
