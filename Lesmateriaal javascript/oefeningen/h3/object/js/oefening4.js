"use strict";

let persoon = {
    voornaam: "Indy",
    naam: "Iri",
    telefoonnummer: "0493528694",
    geboortedatum: "07/08/1997",
    email: "indyiri@gmail.com",
    lengte: "178 cm",
    gewicht: "71 kg",
    leeftijd: 28,
    huidskleur: "Blank",
    oogkleur: "Bruin"
};

// Verwijder eigenschappen lengte & gewicht
delete persoon.lengte;
delete persoon.gewicht;

// Converteren naar array
let persoonArray = Object.entries(persoon);
console.log(persoonArray);

// CSS-tabel voor overzicht
let tabel = "<table style='border-collapse: collapse; width: 60%;'>";
for (let [eigenschap, waarde] of persoonArray) {
    tabel += "<tr>" +
        "<th style='border: 1px solid black; padding: 5px; background-color: #f2f2f2; text-align: left;'>" + eigenschap + "</th>" +
        "<td style='border: 1px solid black; padding: 5px;'>" + waarde + "</td>" +
        "</tr>";
}
tabel += "</table>";
document.write(tabel);

