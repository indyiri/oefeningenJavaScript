"use strict";

let dagen = ["Zondag", "Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag"];
let now = new Date();
let dag = dagen[now.getDay()];
let uur = now.getHours();
let dagdeel;

if (uur >= 7 && uur < 12) {
    dagdeel = "Goedemorgen";
} else if (uur >= 12 && uur < 18) {
    dagdeel = "Goede dag";
} else {
    dagdeel = "Goede avond";
}

switch (dag) {
    default:
        document.write(dagdeel + ", het is vandaag " + dag);
        break;
}
