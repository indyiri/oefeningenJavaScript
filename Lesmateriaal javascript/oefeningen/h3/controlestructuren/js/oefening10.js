"use strict";

let aantalLijnen = 7;

for (let i = 1; i <= aantalLijnen; i++) {
    let lijn = "#".repeat(i);
    console.log(lijn);
    document.write(lijn + "<br>");
}
