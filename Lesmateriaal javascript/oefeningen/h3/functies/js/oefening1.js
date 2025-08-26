"use strict";

function vermenigvuldig(getal1, getal2) {
    if (typeof getal1 !== "number" || typeof getal2 !== "number" ||
        Number.isNaN(getal1) || Number.isNaN(getal2)) {
        return "Ongeldige input!";
    }
    return getal1 * getal2;
}

document.write("Resultaat: " + vermenigvuldig(5, 7));
