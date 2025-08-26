"use strict";

// Zoek het element met id="title" en bewaar dit in de variabele 'title'
const title = document.getElementById("title");

// Zoek alle <p>-elementen in de pagina en bewaar ze in een NodeList (vergelijkbaar met array)
const paragraphs = document.querySelectorAll("p");

// Zoek de knop met id="biggerBtn" (de knop om tekst groter te maken)
const biggerBtn = document.getElementById("biggerBtn");

// Zoek de knop met id="smallerBtn" (de knop om tekst kleiner te maken)
const smallerBtn = document.getElementById("smallerBtn");

// Voeg een click-eventlistener toe aan de 'grotere tekst'-knop
// Wanneer de gebruiker klikt, wordt een anonieme arrow-functie uitgevoerd
biggerBtn.addEventListener("click", () => {
    // Verander de font-grootte van de titel naar 48 pixels
    title.style.fontSize = "48px";

    // Loop door alle paragrafen met forEach
    // Voor elke paragraaf (p) wordt de font-grootte aangepast naar 24 pixels
    paragraphs.forEach(p => p.style.fontSize = "24px");
});

// Voeg een click-eventlistener toe aan de 'kleinere tekst'-knop
// Wanneer de gebruiker klikt, wordt een andere arrow-functie uitgevoerd
smallerBtn.addEventListener("click", () => {
    // Verander de font-grootte van de titel naar 22 pixels
    title.style.fontSize = "22px";

    // Loop opnieuw door alle paragrafen en maak de tekst kleiner (14 pixels)
    paragraphs.forEach(p => p.style.fontSize = "14px");
});

