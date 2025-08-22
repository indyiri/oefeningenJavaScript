"use strict"

let getal;

while (true) {
    getal = prompt("Geef een getal tussen 1 en 5");

    getal = Number(getal);

    if (Number.isNaN(getal)) {
        alert("Geef een geldig getal in!");
    }
    else if (!Number.isNaN(getal) && (getal > 5 || getal <= 0)) {
        alert("U moet een getal tussen 1 en 5 ingeven!");
    }
    else if (getal <= 5 || getal >= 1) {
        alert("U heeft het getal " + getal + " ingegeven!");
        console.log(getal);
        break;
    }
}
