"use strict";

let input;
do {
    input = prompt("Geef een getal van 1 tot 10:");
    if (input === null) break;
    input = Number(input);
} while (Number.isNaN(input) || input < 1 || input > 10);

if (input) {
    for (let i = 1; i <= 10; i++) {
        document.write(input + " x " + i + " = " + (input * i) + "<br>");
    }
} else {
    document.write("Niet mogelijk.");
}
