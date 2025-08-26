"use strict";

function telDeKlinkers(zin) {
    if (!zin || typeof zin !== "string") return 0;
    let count = 0;
    let klinkers = "aeiou";
    for (let letter of zin.toLowerCase()) {
        if (klinkers.includes(letter)) count++;
    }
    return count;
}

let zin = prompt("Geef een zin in:");
if (zin !== null) {
    alert("Aantal klinkers: " + telDeKlinkers(zin));
}
