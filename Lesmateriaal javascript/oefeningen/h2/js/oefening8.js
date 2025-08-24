"use strict"

let eersteGetal = " ";
let tweedeGetal = " ";

do {
    eersteGetal = Number(prompt("Geef een geheel getal in: "));

    if (Number.isNaN(eersteGetal) || !Number.isInteger(eersteGetal)) {
        alert("U moet een geheel getal ingeven. Probeer opnieuw!");
    }
}
while (Number.isNaN(eersteGetal) || !Number.isInteger(eersteGetal));


do {
    tweedeGetal = Number(prompt("Geef een geheel getal in: "));

    if (Number.isNaN(tweedeGetal) || !Number.isInteger(tweedeGetal)) {
        alert("U moet een geheel getal ingeven. Probeer opnieuw!");
    }
}
while (Number.isNaN(tweedeGetal) || !Number.isInteger(tweedeGetal));


document.getElementById("vermenigvuldiging").innerHTML = "De uitkomst van de vermenigvuldiging van " + eersteGetal + " en " + tweedeGetal + " is: " + (eersteGetal * tweedeGetal);
document.getElementById("optelling").innerHTML = "De uitkomst van de vermenigvuldiging van " + eersteGetal + " en " + tweedeGetal + " is: " + (eersteGetal + tweedeGetal);
document.getElementById("aftrekking").innerHTML = "De uitkomst van de vermenigvuldiging van " + eersteGetal + " en " + tweedeGetal + " is: " + (eersteGetal - tweedeGetal);
document.getElementById("deling").innerHTML = "De uitkomst van de vermenigvuldiging van " + eersteGetal + " en " + tweedeGetal + " is: " + (eersteGetal / tweedeGetal);
