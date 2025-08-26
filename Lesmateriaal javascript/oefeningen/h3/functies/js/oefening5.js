"use strict";

function zinSplitsen(zin, index) {
    if (!zin || typeof zin !== "string") {
        return "Ongeldige zin!"
    }
    if (Number.isNaN(index) || index < 0 || index > zin.length) {
        return "Fout getal!"
    }

    let deel1 = zin.substring(0, index);
    let deel2 = zin.substring(index);
    return [deel1, deel2];
}

let zin = prompt("Geef een zin in:");
if (zin !== null) {
    let n = Number(prompt("Geef een getal tussen 0 en " + zin.length));
    let resultaat = zinSplitsen(zin, n);
    alert(resultaat[0] + " | " + resultaat[1]);
}
