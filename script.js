const start = new Date("2026-11-24T04:39:33Z").getTime();

function updateCounter() {
    const now = Date.now();
    const elapsed = Math.max(0, now - start);
    const totalSeconds = Math.floor(elapsed / 1000);
    const totalDays = Math.floor(totalSeconds / 86400);
    const totalHours = Math.floor((totalSeconds % 86400) / 3600);
    const totalMinutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    let totalDaysD = "";
    let totalHoursD = "";
    let totalMinutesD = "";
    let secondsD = "";
    
    if (totalDays > 1) {
        totalDaysD = totalDays + ' days';
    } else if (totalDays === 1) {
        totalDaysD = totalDays + ' day';
    } else {
        totalDaysD = '';
    }

    if (totalHours > 1) {
        totalHoursD = totalHours + ' hours'
    } else if (totalHours === 1) {
        totalHoursD = totalHours + ' hour'
    } else {
        totalHoursD = '';
    }

    if (totalMinutes > 1) {
        totalMinutesD = totalMinutes + ' minutes'
    } else if (totalMinutes === 1) {
        totalMinutesD = totalMinutes + ' minute'
    } else {
        totalMinutesD = '';
    }

    if (seconds > 1) {
        secondsD = seconds + ' seconds'
    } else if (seconds === 1) {
        secondsD = seconds + ' second'
    } else {
        secondsD = '';
    }

    document.getElementById("time").textContent = `${totalDaysD} ${totalHoursD} ${totalMinutesD} ${secondsD}`;
    document.getElementById("totalSeconds").textContent = `that's ${totalSeconds} seconds`;

}

updateCounter();
setInterval(updateCounter, 1000);
