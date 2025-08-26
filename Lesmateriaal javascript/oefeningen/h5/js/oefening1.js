"use strict";

"use strict";

document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("inputTekst");
    const knop = document.getElementById("btnTonen");
    const resultaat = document.getElementById("resultaat");

    knop.addEventListener("click", function () {
        let waarde = input.value.trim();

        if (waarde === "") {
            resultaat.textContent = "";
            alert("⚠️ Gelieve eerst tekst in te vullen!");
            return;
        }

        // Toon de tekst
        resultaat.textContent = waarde;
    });
});
