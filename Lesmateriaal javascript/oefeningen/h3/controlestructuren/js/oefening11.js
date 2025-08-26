"use strict";

let aantal;
do {
    aantal = prompt("Hoeveel lijnen moet de driehoek hebben? (0–10)");
    if (aantal === null) break;
    aantal = Number(aantal);
} while (Number.isNaN(aantal) || aantal < 0 || aantal > 10);

if (aantal !== null) {
    for (let i = 1; i <= aantal; i++) {
        let lijn = "#".repeat(i);
        console.log(lijn);
        document.write(lijn + "<br>");
    }
} else {
    document.write("Niet mogelijk.");
}
