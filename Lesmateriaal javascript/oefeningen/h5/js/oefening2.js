"use strict";

// Wacht tot het hele HTML-document is ingeladen voordat de JS-code uitgevoerd wordt
document.addEventListener("DOMContentLoaded", function () {

    // Zoek het inputveld op met id="inputTekst" en bewaar dit in de variabele 'input'
    const input = document.getElementById("inputTekst");

    // Zoek de knop op met id="btnTonen" en bewaar dit in de variabele 'knop'
    const knop = document.getElementById("btnTonen");

    // Zoek het element op met id="resultaat" (bijvoorbeeld een <p> of <div>)
    // Dit is de plek waar we de nieuwe paragraaf naast/onder gaan zetten
    const resultaat = document.getElementById("resultaat");

    // Voeg een eventlistener toe aan de knop
    // → Wanneer de gebruiker op de knop klikt, wordt de anonieme functie uitgevoerd
    knop.addEventListener("click", function () {

        // Haal de waarde uit het inputveld en verwijder overbodige spaties aan begin/einde
        let waarde = input.value.trim();

        // Controleer of er niets is ingevuld
        if (waarde === "") {
            // Toon een waarschuwing en stop de functie (return = einde functie)
            alert("⚠️ Gelieve eerst tekst in te vullen!");
            return;
        }

        // Maak een nieuw <p>-element aan in het geheugen (nog niet zichtbaar op de pagina)
        const nieuwP = document.createElement("p");

        // Zet de tekst van de paragraaf gelijk aan wat de gebruiker heeft ingevoerd
        nieuwP.textContent = waarde;

        // Voeg extra CSS-klassen toe om de tekststijl te bepalen
        // "fw-bold" = vette tekst, "text-primary" = meestal blauwe tekst (Bootstrap)
        nieuwP.classList.add("fw-bold", "text-primary");

        // Voeg het nieuwe <p>-element in de DOM toe
        // "afterend" = direct NA het gevonden element 'resultaat'
        resultaat.insertAdjacentElement("afterend", nieuwP);

        // Maak het inputveld weer leeg zodat de gebruiker iets nieuws kan typen
        input.value = "";

        // Zet de cursor terug in het inputveld (handig voor de volgende invoer)
        input.focus();
    });
});

