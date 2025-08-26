"use strict";

let aantalLijnen = 7;

for (let i = 1; i <= aantalLijnen; i++) {
    let spaties = " ".repeat(aantalLijnen - i);
    let blokjes = "#".repeat(2 * i - 1);
    console.log(spaties + blokjes);
}
