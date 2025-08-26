"use strict";

// Wacht tot de volledige HTML-structuur is ingeladen (maar vóór alle afbeeldingen/styles geladen zijn)
// Dit zorgt ervoor dat de elementen in de DOM zeker bestaan vóór we ze proberen op te vragen.
document.addEventListener("DOMContentLoaded", function () {

    // Zoek het inputveld op met id="inputTekst"
    // Hier kan de gebruiker tekst intypen
    const input = document.getElementById("inputTekst");

    // Zoek de knop op met id="btnTonen"
    // Op deze knop moet de gebruiker klikken om de tekst te tonen
    const knop = document.getElementById("btnTonen");

    // Zoek het element op met id="resultaat"
    // Hier zullen we de ingevoerde tekst tonen nadat de gebruiker op de knop klikt
    const resultaat = document.getElementById("resultaat");

    // Koppel een "click"-eventlistener aan de knop
    // Wanneer de knop aangeklikt wordt, zal de onderstaande functie uitgevoerd worden
    knop.addEventListener("click", function () {

        // Haal de waarde op die in het inputveld staat
        // .trim() verwijdert eventuele spaties vooraan en achteraan de tekst
        let waarde = input.value.trim();

        // Controleer of de waarde leeg is (gebruiker heeft niets ingevuld of enkel spaties)
        if (waarde === "") {
            // Zorg dat er geen oude tekst in het resultaat blijft staan
            resultaat.textContent = "";

            // Toon een waarschuwing voor de gebruiker
            alert("⚠️ Gelieve eerst tekst in te vullen!");

            // Stop de functie meteen (zodat er verder niets uitgevoerd wordt)
            return;
        }

        // Als de waarde niet leeg is:
        // Toon de ingevoerde tekst in het 'resultaat'-element
        resultaat.textContent = waarde;
    });
});

