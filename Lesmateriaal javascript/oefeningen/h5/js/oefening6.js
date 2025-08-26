"use strict";

// Zoek het inputveld op met id="itemInput" en bewaar dit in de variabele 'input'
const input = document.getElementById("itemInput");

// Zoek de knop op met id="addBtn" en bewaar dit in de variabele 'addBtn'
const addBtn = document.getElementById("addBtn");

// Zoek de <ul> of <ol> lijst op met id="list" waar we items aan zullen toevoegen
const list = document.getElementById("list");

// Voeg een 'click'-eventlistener toe aan de knop.
// Wanneer er op de knop wordt geklikt, wordt de anonieme functie uitgevoerd.
addBtn.addEventListener("click", () => {

    // Haal de waarde uit het inputveld op en verwijder spaties voor en na met trim()
    let item = input.value.trim();

    // Controleer of de waarde leeg is
    if (item === "") {
        // Toon een waarschuwing en stop de functie met 'return'
        alert("Voer een geldig item in!");
        return; // de rest van de code onder dit punt wordt niet uitgevoerd
    }

    // Maak een nieuw <li>-element aan (lijst-item)
    const li = document.createElement("li");

    // Zet de tekst van het <li>-element gelijk aan de ingevoerde waarde + een spatie
    li.textContent = item + " ";

    // Maak een nieuw <a>-element aan (een link) dat als verwijder-knop dient
    const removeBtn = document.createElement("a");

    // Zet de linkbestemming op "#" zodat het klikbaar is, maar nergens naartoe gaat
    removeBtn.href = "#";

    // Zet de zichtbare tekst van de link op "[verwijder]"
    removeBtn.textContent = "[verwijder]";

    // Voeg de verwijder-knop toe als kind van het <li>-element
    li.appendChild(removeBtn);

    // Voeg het complete <li>-element toe aan de lijst (ul of ol)
    list.appendChild(li);

    // Maak het inputveld terug leeg zodat er een nieuw item ingevoerd kan worden
    input.value = "";
});

