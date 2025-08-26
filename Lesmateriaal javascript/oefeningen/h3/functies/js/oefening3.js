"use strict";

function isVijftig(getal1, getal2) {
    if ([getal1, getal2].some(g => Number.isNaN(g) || g < 0 || g > 100)) {
        return "Ongeldige input!";
    }
    if (getal1 === 50 || getal2 === 50 || getal1 + getal2 === 50) {
        return "Hoera VIJFTIG!";
    }
    return "Geen vijftig gevonden.";
}

let g1, g2;
do {
    g1 = Number(prompt("Geef het eerste getal (0–100):"));
} while (Number.isNaN(g1) || g1 < 0 || g1 > 100);

do {
    g2 = Number(prompt("Geef het tweede getal (0–100):"));
} while (Number.isNaN(g2) || g2 < 0 || g2 > 100);

document.write(isVijftig(g1, g2));
