"use strict";

function startMetHallo(zin) {
    if (!zin || typeof zin !== "string") {
        return "Ongeldige invoer!";
    }
    zin = zin.trim();
    if (zin.toLowerCase().startsWith("hallo")) {
        return zin;
    } else {
        let eersteLetter = zin.charAt(0).toLowerCase() + zin.slice(1);
        return "Hallo, " + eersteLetter;
    }
}

let invoer = prompt("Geef een zin in:");
if (invoer !== null) {
    console.log(startMetHallo(invoer));
}
