"use strict";

// Zoek het <table>-element op met id="calendar" en sla dit op in de variabele 'table'
const table = document.getElementById("calendar");

// Array met 24 berichten (één voor elke dag/cel in de kalender)
// Als er meer cellen zouden zijn dan berichten, wordt de fallback gebruikt: "Geen bericht beschikbaar"
const messages = [
    "Fijne dag!", "Blijf glimlachen!", "Je kan het!", "Succes met alles!",
    "Geniet van vandaag!", "Trots op jou!", "Hou vol!", "Maak er iets moois van!",
    "Koffie helpt altijd!", "Lach vandaag extra!", "Wees lief voor jezelf!",
    "Gelukkig kerstfeest!", "Nieuwe kansen wachten!", "Je bent geweldig!",
    "Blijf dromen!", "Maak tijd voor plezier!", "Doe iets nieuws!",
    "Kleine stapjes tellen ook!", "Zorg voor een vriend!", "Leef gezond!",
    "Vriendschap is goud!", "Je bent uniek!", "Kerst komt eraan!", "Geniet van het leven!"
];

// ====== BASISOPMAAK VAN DE TABEL ======
table.style.borderCollapse = "collapse"; // Randen van cellen samenvoegen (netter uitzicht)
table.style.marginTop = "20px";          // Ruimte boven de tabel

// 'count' houdt bij welk dagnummer we tonen (start bij 1)
let count = 1;

// Maak 4 rijen (r = row)
for (let r = 0; r < 4; r++) {
    // Voeg een nieuwe rij toe aan de tabel
    const row = table.insertRow();

    // Maak 6 cellen per rij (c = column)
    for (let c = 0; c < 6; c++) {
        // Voeg een cel toe aan de rij
        const cell = row.insertCell();

        // Bepaal welk nummer in deze cel komt
        const cellIndex = count;

        // ====== OPMAAK VOOR ELKE CEL ======
        cell.style.border = "1px solid black";   // zwarte rand
        cell.style.width = "80px";               // breedte van de cel
        cell.style.height = "80px";              // hoogte van de cel
        cell.style.textAlign = "center";         // tekst in het midden horizontaal
        cell.style.verticalAlign = "middle";     // tekst in het midden verticaal
        cell.style.cursor = "pointer";           // muis verandert in handje bij hover
        cell.style.fontWeight = "bold";          // tekst vet gedrukt

        // Zet het celnummer (1 t.e.m. 24) als inhoud
        cell.textContent = String(cellIndex);

        // ====== EVENT: WAT GEBEURT ER ALS JE OP EEN CEL KLIKT? ======
        cell.addEventListener("click", () => {
            // Controleer of de cel nog niet eerder geopend is
            if (!cell.classList.contains("opened")) {
                // Toon het juiste bericht uit de array
                // cellIndex - 1 omdat arrays vanaf 0 tellen
                // Als er geen bericht is: toon "Geen bericht beschikbaar"
                cell.textContent = messages[cellIndex - 1] || "Geen bericht beschikbaar";

                // ====== OPMAAK NA KLIKKEN ======
                cell.style.backgroundColor = "lightgreen"; // groene achtergrond
                cell.style.color = "darkred";              // rode tekstkleur

                // Voeg de klasse "opened" toe zodat we weten dat deze cel al geopend is
                // (zo voorkom je dat het bericht bij elke klik verandert)
                cell.classList.add("opened");
            }
        });

        // Tel 1 op zodat de volgende cel het volgende dagnummer krijgt
        count++;
    }
}