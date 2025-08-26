"use strict";

document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("inputTekst");
    const knop = document.getElementById("btnTonen");
    const resultaat = document.getElementById("resultaat");

    knop.addEventListener("click", function () {
        let waarde = input.value.trim();

        if (waarde === "") {
            alert("⚠️ Gelieve eerst tekst in te vullen!");
            return;
        }

        // Maak een nieuw <p>-element
        const nieuwP = document.createElement("p");
        nieuwP.textContent = waarde;
        nieuwP.classList.add("fw-bold", "text-primary");

        // Voeg toe onder de bestaande paragraaf
        resultaat.insertAdjacentElement("afterend", nieuwP);

        // Input leegmaken voor volgende keer
        input.value = "";
        input.focus();
    });
});
