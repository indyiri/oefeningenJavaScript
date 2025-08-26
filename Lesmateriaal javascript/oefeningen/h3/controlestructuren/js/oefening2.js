"use strict";

let antwoord = prompt("Doe je graag aan sport? (Ja/Nee)");

if (antwoord !== null) {
    antwoord = antwoord.trim().toLowerCase();

    if (antwoord === "ja") {
        document.write("Just do it!");
    } else if (antwoord === "nee") {
        document.write("Jammer, blijf dan maar liggen");
    } else {
        document.write("Ongeldig antwoord.");
    }
}


