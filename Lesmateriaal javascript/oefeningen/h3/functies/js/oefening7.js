"use strict";

function alleWoordenStartenMetHoofdletter(zin) {
    if (!zin || typeof zin !== "string") return "Ongeldige zin!";
    let woorden = zin.split(" ");
    for (let i = 0; i < woorden.length; i++) {
        woorden[i] = woorden[i].charAt(0).toUpperCase() + woorden[i].slice(1);
    }
    return woorden.join(" ");
}

let zin = "Deze oefeningen zijn héél leuk.";
document.write(alleWoordenStartenMetHoofdletter(zin));
