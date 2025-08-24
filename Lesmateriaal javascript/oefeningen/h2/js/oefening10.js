"use strict"

let input;

while (input !== "Ja" && input !== "Nee") {
    input = prompt("Bent u ouder dan 18 jaar?");

    if ( input !== "Ja" && input !== "Nee") {
        alert("U moet \"Ja\" of \"Nee\" antwoorden!");
    }
}


if (input === "Ja") {
    alert("U mag de website bezoeken!");
}
else if (input === "Nee") {
    alert("U bent te jong om de website te bezoeken!");
}

