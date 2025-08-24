"use strict"

let eersteGetal = null;
let tweedeGetal = null;

do {
    eersteGetal = Number(prompt("Geef een getal in: "));

    if (Number.isNaN(eersteGetal)) {
        alert("U moet een geheel getal ingeven. Probeer opnieuw!");
    }
}
while (Number.isNaN(eersteGetal));


do {
    tweedeGetal = Number(prompt("Geef een geheel getal in: "));

    if (Number.isNaN(tweedeGetal)) {
        alert("U moet een geheel getal ingeven. Probeer opnieuw!");
    }
}
while (Number.isNaN(tweedeGetal));


document.getElementById("vermenigvuldiging").innerHTML = "De uitkomst van de vermenigvuldiging van " + eersteGetal + " en " + tweedeGetal + " is: " + (eersteGetal * tweedeGetal);
document.getElementById("optelling").innerHTML = "De uitkomst van de vermenigvuldiging van " + eersteGetal + " en " + tweedeGetal + " is: " + (eersteGetal + tweedeGetal);
document.getElementById("aftrekking").innerHTML = "De uitkomst van de vermenigvuldiging van " + eersteGetal + " en " + tweedeGetal + " is: " + (eersteGetal - tweedeGetal);
document.getElementById("deling").innerHTML = "De uitkomst van de vermenigvuldiging van " + eersteGetal + " en " + tweedeGetal + " is: " + (eersteGetal / tweedeGetal);
