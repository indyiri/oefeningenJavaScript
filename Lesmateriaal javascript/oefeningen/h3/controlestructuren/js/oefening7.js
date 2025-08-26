"use strict";

let maanden = [
    "Januari", "Februari", "Maart", "April", "Mei", "Juni",
    "Juli", "Augustus", "September", "Oktober", "November", "December"
];

let maandIndex = new Date().getMonth();
document.write("Welkom in de maand " + maanden[maandIndex]);
