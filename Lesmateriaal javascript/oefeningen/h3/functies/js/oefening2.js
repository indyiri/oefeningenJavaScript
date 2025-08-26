"use strict";

function verschil(getal) {
    if (Number.isNaN(getal) || typeof getal !== "number") {
        console.log("Ongeldige invoer!");
        return;
    }
    console.log("Het verschil met 100 is: " + (100 - getal));
}

let invoer;
do {
    invoer = prompt("Geef een getal in:");
    if (invoer === null) break;
    invoer = Number(invoer);
} while (Number.isNaN(invoer));

verschil(invoer);
