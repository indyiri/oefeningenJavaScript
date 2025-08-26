"use strict";

// 1. Tekstkleur paragraaf met id "red"
document.getElementById("red").style.color = "darkred";

// 2. Verwijder paragraaf met id "weg"
let weg = document.getElementById("weg");
if (weg) {
    weg.remove();
}

// 3. Voeg een H1 toe in de header
let h1 = document.createElement("h1");
h1.textContent = "Welkom PandiX";
document.getElementById("header").appendChild(h1);

// 4. Voeg aside toe in main
let aside = document.createElement("aside");
aside.textContent = "Hogeschool PXL, Elfde-Liniestraat 24, 3500 Hasselt";
document.getElementById("main").appendChild(aside);
