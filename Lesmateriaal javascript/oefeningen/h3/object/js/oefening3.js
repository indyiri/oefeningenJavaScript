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

// CSS-tabel
let tabel = "<table style='border-collapse: collapse; width: 60%;'>";
for (let key in persoon) {
    tabel += "<tr>" +
        "<th style='border: 1px solid black; padding: 5px; background-color: #f9f9f9; text-align: left;'>" + key + "</th>" +
        "<td style='border: 1px solid black; padding: 5px;'>" + persoon[key] + "</td>" +
        "</tr>";
}
tabel += "</table>";
document.write(tabel);

