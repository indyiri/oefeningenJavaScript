"use strict";

let persoon = {
    voornaam: "Indy",
    naam: "Iri",
    telefoonnummer: "0493528694",
    geboortedatum: "07/08/1997",
    email: "indyiri@gmail.com",
    beschrijving: function() {
        return "Mijn naam is " + this.voornaam + " " + this.naam +
            " en ik ben geboren op " + this.geboortedatum +
            ". Mijn telefoonnummer is " + this.telefoonnummer +
            " en mijn mailadres is " + this.email +
            ". Via deze gegevens kan je mij altijd contacteren!";
    }
};

// Tabel met CSS
let tabel = "<table style='border-collapse: collapse; width: 60%;'>";
for (let key in persoon) {
    if (typeof persoon[key] !== "function") {
        tabel += "<tr>" +
            "<th style='border: 1px solid black; padding: 5px; background-color: #f2f2f2; text-align: left;'>" + key + "</th>" +
            "<td style='border: 1px solid black; padding: 5px;'>" + persoon[key] + "</td>" +
            "</tr>";
    }
}
tabel += "</table>";
document.write(tabel);

// Beschrijving onder de tabel
document.write("<p style='margin-top: 10px; font-style: italic;'>" + persoon.beschrijving() + "</p>");