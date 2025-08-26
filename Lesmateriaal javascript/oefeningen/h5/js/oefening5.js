"use strict";

const table = document.getElementById("calendar");
const messages = [
    "Fijne dag!", "Blijf glimlachen!", "Je kan het!", "Succes met alles!",
    "Geniet van vandaag!", "Trots op jou!", "Hou vol!", "Maak er iets moois van!",
    "Koffie helpt altijd!", "Lach vandaag extra!", "Wees lief voor jezelf!",
    "Gelukkig kerstfeest!", "Nieuwe kansen wachten!", "Je bent geweldig!",
    "Blijf dromen!", "Maak tijd voor plezier!", "Doe iets nieuws!",
    "Kleine stapjes tellen ook!", "Zorg voor een vriend!", "Leef gezond!",
    "Vriendschap is goud!", "Je bent uniek!", "Kerst komt eraan!", "Geniet van het leven!"
];

// Basisopmaak voor de tabel
table.style.borderCollapse = "collapse";
table.style.marginTop = "20px";

let count = 1;
for (let r = 0; r < 4; r++) {
    const row = table.insertRow();
    for (let c = 0; c < 6; c++) {
        const cell = row.insertCell();
        const cellIndex = count;

        // Basisstijl voor cellen
        cell.style.border = "1px solid black";
        cell.style.width = "80px";
        cell.style.height = "80px";
        cell.style.textAlign = "center";
        cell.style.verticalAlign = "middle";
        cell.style.cursor = "pointer";
        cell.style.fontWeight = "bold";

        cell.textContent = String(cellIndex);

        cell.addEventListener("click", () => {
            if (!cell.classList.contains("opened")) {
                cell.textContent = messages[cellIndex - 1] || "Geen bericht beschikbaar";

                // Opmaak na klikken
                cell.style.backgroundColor = "lightgreen";
                cell.style.color = "darkred";

                cell.classList.add("opened");
            }
        });

        count++;
    }
}

