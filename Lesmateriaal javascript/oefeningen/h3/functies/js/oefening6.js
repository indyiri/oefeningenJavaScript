"use strict";

function verwijderTeken(zin, index) {
    if (!zin || typeof zin !== "string") return "Ongeldige zin!";
    if (Number.isNaN(index) || index < 0 || index >= zin.length) return "Fout getal!";

    let deel1 = zin.substring(0, index);
    let deel2 = zin.substring(index + 1);
    return deel1 + deel2;
}

let zin = prompt("Geef een zin in:");
if (zin !== null) {
    let n = Number(prompt("Geef een index (0–" + (zin.length - 1) + "):"));
    console.log(verwijderTeken(zin, n));
}
