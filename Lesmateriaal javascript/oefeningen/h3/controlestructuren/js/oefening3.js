"use strict";

let now = new Date();
let uur = now.getHours();
let minuten = now.getMinutes().toString().padStart(2, "0");

if (uur < 12) {
    document.write("Het is " + uur + ":" + minuten + " - Goedemorgen!");
} else {
    document.write("Het is " + uur + ":" + minuten + " - Goedemiddag!");
}


