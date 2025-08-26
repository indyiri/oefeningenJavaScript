"use strict";

// Array met boeken
let boeken = [
    { titel: "The theory of everything", auteur: "Stephen Hawking", gelezen: "Ja" },
    { titel: "12 rules for life", auteur: "Jordan Peterson", gelezen: "Nee" }
];

// Koppel aan de UL
let lijst = document.getElementById("boekenlijst");

boeken.forEach(boek => {
    let li = document.createElement("li");
    li.textContent = `${boek.titel} - ${boek.auteur} - Gelezen: ${boek.gelezen}`;
    lijst.appendChild(li);
});
