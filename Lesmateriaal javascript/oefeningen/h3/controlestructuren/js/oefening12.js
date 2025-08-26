"use strict";

let aantalLijnen = 7;

for (let i = 1; i <= aantalLijnen; i++) {
    let spaties = " ".repeat(aantalLijnen - i);
    let blokjes = "#".repeat(i);
    console.log(spaties + blokjes);
}
