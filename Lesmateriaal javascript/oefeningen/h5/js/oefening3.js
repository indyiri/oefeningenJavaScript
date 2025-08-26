"use strict";
// Activeert de 'strict mode' in JavaScript.
// Dit zorgt ervoor dat je minder snel fouten kan maken
// (bijvoorbeeld geen variabelen gebruiken die niet gedeclareerd zijn).

// Elementen uit de HTML ophalen en opslaan in constante variabelen
const input = document.getElementById("inputText");   // tekstveld waar de gebruiker iets in typt
const showBtn = document.getElementById("showBtn");   // knop om de tekst te tonen
const clearBtn = document.getElementById("clearBtn"); // knop om de output te wissen
const output = document.getElementById("output");     // plaats waar tekst getoond wordt

// Functie om de ingevoerde tekst te tonen
function showText() {
    // Haal de tekst op uit het inputveld en verwijder spaties aan begin/einde
    let text = input.value.trim();

    // Controleer of het tekstveld leeg is
    if (text === "") {
        alert("Vul eerst tekst in!");  // waarschuwing tonen
        input.focus();                 // cursor terug in het inputveld zetten
        return;                        // functie stoppen (niet verder uitvoeren)
    }

    // Alle bestaande 'span'-elementen in output opzoeken
    const spans = output.querySelectorAll("span");

    // Voor elk bestaand span: kleur en vetgedrukte stijl terugzetten naar normaal
    spans.forEach(span => {
        span.style.color = "black";          // terug zwart
        span.style.fontWeight = "normal";    // niet meer vet
    });

    // Nieuw 'span'-element aanmaken
    const newSpan = document.createElement("span");
    newSpan.textContent = text;        // de ingevoerde tekst erin plaatsen
    newSpan.style.color = "red";       // rood maken
    newSpan.style.fontWeight = "bold"; // vetgedrukt maken

    // Nieuw span toevoegen aan de output (met spatie ervoor zodat woorden gescheiden zijn)
    output.append(" ", newSpan);

    // Inputveld leegmaken en cursor terug erin plaatsen
    input.value = "";
    input.focus();
}

// Eventlistener toevoegen aan de 'Tonen'-knop
// → Wanneer gebruiker op de knop klikt, wordt showText() uitgevoerd
showBtn.addEventListener("click", showText);

// Eventlistener toevoegen aan de 'Wissen'-knop
// → Wanneer gebruiker klikt, wordt de output leeg gemaakt
clearBtn.addEventListener("click", () => {
    output.innerHTML = ""; // alle inhoud van output-element wissen
    input.focus();         // cursor terug in het inputveld plaatsen
});

// Eventlistener toevoegen aan het inputveld voor toetsenbord-events
// → Hiermee kan je ook de Enter-toets gebruiken als sneltoets voor 'Tonen'
input.addEventListener("keydown", (event) => {
    // Controleer of de ingedrukte toets 'Enter' is
    if (event.key === "Enter") {
        event.preventDefault(); // voorkomt dat Enter standaard gedrag uitvoert (zoals submit of refresh)
        showBtn.click();        // simuleert een klik op de 'Tonen'-knop
    }
});
