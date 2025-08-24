"use strict"

let input ="";

while (input.indexOf(" ") === -1) {
    input = prompt("Geef een random zin in: ");
    if (input.indexOf(" ") === -1) {
        alert("Geef een zin in met een spatie. Probeer opnieuw!")
    }
}

let positieEersteSpatie = input.indexOf(" ");

alert("De spatie staat in de ingegeven zin op positie " + (positieEersteSpatie + 1));