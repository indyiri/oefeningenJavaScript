"use strict";

let persoon1 = {
    voornaam: "Indy",
    naam: "Iri",
    telefoonnummer: "0493528694",
    geboortedatum: "07/08/1997",
    email: "indyiri@gmail.com"
};

console.log(persoon1);

// CSS tabel tonen
let tabel1 = "<table style='border-collapse: collapse; width: 60%;'>";
for (let key in persoon1) {
    tabel1 += "<tr>" +
        "<th style='border: 1px solid black; padding: 5px; background-color: #f2f2f2; text-align: left;'>" + key + "</th>" +
        "<td style='border: 1px solid black; padding: 5px;'>" + persoon1[key] + "</td>" +
        "</tr>";
}
tabel1 += "</table>";
document.write(tabel1);





//UITBREIDING
// Vraag gegevens op (met basisvalidatie)
function vraagNietLeeg(vraag) {
    let invoer;
    do {
        invoer = prompt(vraag);
    } while (!invoer || invoer.trim() === "");
    return invoer.trim();
}

let persoon2 = {
    voornaam: vraagNietLeeg("Geef je voornaam in:"),
    naam: vraagNietLeeg("Geef je achternaam in:"),
    telefoonnummer: vraagNietLeeg("Geef je telefoonnummer in:"),
    geboortedatum: vraagNietLeeg("Geef je geboortedatum in (dd/mm/jjjj):"),
    email: vraagNietLeeg("Geef je e-mailadres in:")
};

console.log(persoon2);

// Tabel tonen op de pagina
let tabel2 = "<table style='border-collapse: collapse; width: 50%;'>";
for (let key in persoon2) {
    tabel2 += "<tr>" +
        "<th style='border: 1px solid black; padding: 5px; text-align: left;'>" + key + "</th>" +
        "<td style='border: 1px solid black; padding: 5px;'>" + persoon2[key] + "</td>" +
        "</tr>";
}
tabel2 += "</table>";
document.write(tabel2);
