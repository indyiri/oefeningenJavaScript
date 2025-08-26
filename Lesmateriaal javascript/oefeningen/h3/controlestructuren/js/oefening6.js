"use strict";

let antwoord = prompt("Doe je graag aan sport? (Ja/Nee)");

if (antwoord !== null) {
    switch (antwoord.trim().toLowerCase()) {
        case "ja":
            document.write("Just do it!");
            break;
        case "nee":
            document.write("Jammer, blijf dan maar liggen");
            break;
        default:
            document.write("Dat was niet duidelijk, antwoord je vanuit je luie zetel?");
    }
}
