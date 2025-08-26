"use strict";

// Array met boeken
let boeken = [
    { titel: "The theory of everything", auteur: "Stephen Hawking", gelezen: "Ja" },
    { titel: "12 rules for life", auteur: "Jordan Peterson", gelezen: "Nee" }
];

// Koppel aan de UL
let lijst = document.getElementById("boekenlijst");

// Ga met forEach door de array 'boeken'.
// Elke iteratie wordt één boek-object uit de array in de variabele 'boek' gezet.
boeken.forEach(boek => {

    // Maak een nieuw <li> (list item) element aan in het geheugen (nog niet zichtbaar in de pagina).
    let li = document.createElement("li");

    // Stel de tekstinhoud van het <li>-element in.
    // We gebruiken template literals (`...`) om makkelijk waarden van het boek in de tekst te plaatsen.
    // Voorbeeld: "De Hobbit - Tolkien - Gelezen: ja"
    li.textContent = `${boek.titel} - ${boek.auteur} - Gelezen: ${boek.gelezen}`;

    // Voeg het net aangemaakte <li>-element toe aan de <ul> of <ol> met de naam 'lijst'.
    // Nu wordt het effectief zichtbaar in de HTML-pagina.
    lijst.appendChild(li);
});
