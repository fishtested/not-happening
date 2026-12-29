const start = new Date("2026-11-24T04:39:33Z").getTime();

function updateCounter() {
    const now = Date.now();
    const elapsed = Math.max(0, now - start);
    const totalSeconds = Math.floor(elapsed / 1000);
    document.getElementById("time").textContent = totalSeconds;
}

updateCounter();
setInterval(updateCounter, 1000);