"use strict";

let now = new Date();
let uur = now.getHours();
let minuten = now.getMinutes().toString().padStart(2, "0");
let boodschap;

if (uur >= 7 && uur < 12) {
    boodschap = "Goedemorgen";
} else if (uur >= 12 && uur < 18) {
    boodschap = "Goede dag";
} else {
    boodschap = "Goede avond";
}

document.write("Het is " + uur + ":" + minuten + " - " + boodschap);
