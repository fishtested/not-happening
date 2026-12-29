const start = new Date("2026-11-24T04:39:33Z").getTime();

function updateCounter() {
    const now = Date.now();
    const elapsed = Math.max(0, now - start);
    const totalSeconds = Math.floor(elapsed / 1000);
    const totalDays = Math.floor(totalSeconds / 86400);
    const totalHours = Math.floor((totalSeconds % 86400) / 3600);
    const totalMinutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    document.getElementById("time").textContent = `${totalDays} days, ${totalHours} hours, ${totalMinutes} minutes, ${seconds} seconds`;

}

updateCounter();
setInterval(updateCounter, 1000);
