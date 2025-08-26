"use strict";

// Random getal tussen 0 en 100
let getal = Math.floor(Math.random() * 101);  //Math.random() geeft een random kommagetal tussen 0 (inclusief) en 1 (exclusief)
document.write("Het getal is: " + getal + "<br>");

if (getal < 50) {
    document.write("Te laag");
} else if (getal === 50) {
    document.write("Proficiat, goed gegokt!");
} else {
    document.write("Te hoog");
}


