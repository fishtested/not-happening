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

let happenings = [];

async function loadEvents() {
    const response = await fetch("https://hackclub.com/api/v1/events");
    const result = await response.json();

    const events = result.data.filter(event => {
        return new Date(event.announcedAt).getTime() >= start
            && (event.format === "in-person" || event.format === "both");
    });

    events.forEach(event => {
        happenings.push([
            event.name,
            event.announcedAt,
            event.url || event.slackUrl
        ]);
    });
}

async function loadSlackerNews() {
    const response = await fetch("https://not-happening.ffsh.workers.dev");
    const articles = await response.json();

    articles.forEach(article => {
        if (new Date(article.date).getTime() >= start) {
            happenings.push([
                article.title,
                article.date,
                article.link
            ]);
        }
    });
}

function showHappenings() {
    happenings.sort((a, b) => new Date(b[1]) - new Date(a[1]));

    const container = document.getElementById("events");

    happenings.forEach(item => {
        const line = document.createElement("div");
        line.className = "happening";

        const name = document.createElement(item[2] ? "a" : "span");
        name.textContent = item[0];

        if (item[2]) {
            name.href = item[2];
        }

        const date = document.createElement("span");
        date.textContent = " was announced/posted on " + new Date(item[1]).toISOString().substring(0, 10);

        line.appendChild(name);
        line.appendChild(date);
        container.appendChild(line);
    });
}

async function loadEverything() {
    await loadEvents();
    await loadSlackerNews();

    showHappenings();
}

loadEverything();
