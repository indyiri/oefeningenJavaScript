"use strict";

let currentYear = new Date().getFullYear();
let geboortejaar;

do {
    geboortejaar = prompt("Geef je geboortejaar in (4 cijfers):");

    // controle op annuleren
    if (geboortejaar === null) {
        alert("Invoer geannuleerd.");
        break;
    }

    geboortejaar = Number(geboortejaar);

} while (
    Number.isNaN(geboortejaar) ||
    geboortejaar.toString().length !== 4 ||
    geboortejaar <= 0 ||
    geboortejaar > currentYear
    );

if (geboortejaar) {
    let leeftijd = currentYear - geboortejaar;
    alert("Je bent ongeveer " + leeftijd + " jaar oud.");

    if (leeftijd > 20) {
        alert("Je bent oud genoeg om de informatie op deze webpagina te bekijken");
    }
}
