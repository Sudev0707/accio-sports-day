const score = {
    red: 0,
    blue: 0,
    green: 0,
    yellow: 0
};

function OpeningCeremony(score, callback) {
    console.log("🏅 Opening Ceremony Started");

    let seconds = 0;

    const interval = setInterval(() => {
        seconds++;
        console.log(`Opening Ceremony Running... ${seconds}s`);

        if (seconds === 3) {
            clearInterval(interval);
            console.log("Opening Ceremony Completed\n");
            callback(score, LongJump);
        }
    }, 1000);
}

function Race100M(score, callback) {
    console.log("🏃 100M Race Started");

    setTimeout(() => {
        const raceTimes = {
            red: Math.random() * 6 + 10,
            blue: Math.random() * 6 + 10,
            green: Math.random() * 6 + 10,
            yellow: Math.random() * 6 + 10
        };

        console.log("Race Times:", raceTimes);

        const sorted = Object.entries(raceTimes).sort(
            (a, b) => a[1] - b[1]
        );

        score[sorted[0][0]] += 50;
        score[sorted[1][0]] += 25;

        console.log("Scores After Race100M");
        console.table(score);

        callback(score, HighJump);
    }, 3000);
}

function LongJump(score, callback) {
    console.log("🏅 Long Jump Started");

    setTimeout(() => {
        const colors = ["red", "blue", "green", "yellow"];

        const winner =
            colors[Math.floor(Math.random() * colors.length)];

        score[winner] += 150;

        console.log(`Long Jump Winner: ${winner}`);
        console.table(score);

        callback(score, AwardCeremony);
    }, 2000);
}

function HighJump(score, callback) {
    console.log("🤸 High Jump Started");

    const color = prompt(
        "Enter the color with highest jump (red, blue, green, yellow):"
    );

    if (color && score.hasOwnProperty(color.toLowerCase())) {
        score[color.toLowerCase()] += 100;
        console.log(`${color} gets 100 points`);
    } else {
        console.log("Invalid input or event cancelled");
    }

    console.table(score);

    callback(score);
}

function AwardCeremony(score) {
    console.log("🏆 Award Ceremony");

    console.table(score);

    const rankings = Object.entries(score).sort(
        (a, b) => b[1] - a[1]
    );

    console.log(
        ` First Place: ${rankings[0][0]} (${rankings[0][1]} points)`
    );
    console.log(
        ` Second Place: ${rankings[1][0]} (${rankings[1][1]} points)`
    );
    console.log(
        ` Third Place: ${rankings[2][0]} (${rankings[2][1]} points)`
    );
}

OpeningCeremony(score, Race100M);