"use strict";

function grootsteGetal() {
    let max = null;
    while (true) {
        let input = prompt("Geef een getal in (of 'stop' om te eindigen):");
        if (input === null) break;
        if (input.toLowerCase() === "stop") break;

        let num = Number(input);
        if (Number.isNaN(num)) {
            console.log("Geen geldig getal!");
            continue;
        }
        if (max === null || num > max) {
            max = num;
        }
    }

    if (max !== null) {
        console.log("Het grootste getal is: " + max);
    } else {
        console.log("Geen geldig getal ingegeven.");
    }
}

grootsteGetal();
