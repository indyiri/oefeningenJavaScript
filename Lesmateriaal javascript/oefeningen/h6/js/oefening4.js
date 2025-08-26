"use strict";

// Alle HTML-elementen die we nodig hebben in één object verzamelen.
// Zo kunnen we ze later makkelijk aanspreken zonder steeds opnieuw getElementById te gebruiken.
const els = {
    status: document.getElementById("status"), // Hier tonen we meldingen (bv. laden, foutmelding).
    joke: document.getElementById("joke"),     // Hier komt de grap zelf in terecht.
    btn: document.getElementById("btnJoke")    // Dit is de knop waarmee we een nieuwe grap ophalen.
};

// Variabele die bijhoudt hoeveel grappen er al opgehaald zijn.
let jokeCount = 0;
// Maximum aantal grappen dat mag opgehaald worden.
const maxJokes = 5;

/**
 * Functie om de statusbalk (het status-element in de HTML) bij te werken.
 * @param msg - de tekst die we willen tonen
 * @param isError - optionele parameter (default = false).
 *                  true betekent dat er iets misgelopen is → rode kleur.
 */
function setStatus(msg, isError = false) {
    els.status.textContent = msg;                   // Zet de tekst in het status-element.
    els.status.classList.toggle("muted", !isError); // Toggle de CSS-class 'muted' als er geen fout is.
    els.status.style.color = isError ? "#b00020" : "#666"; // Rood bij fout, grijs bij normaal.
}

/**
 * Functie om een grap op te halen van de Chuck Norris API.
 * Dit gebeurt telkens wanneer de gebruiker op de knop klikt.
 */
function fetchJoke() {
    // Eerst controleren of we niet over het maximum aantal grappen zitten.
    if (jokeCount >= maxJokes) {
        setStatus("Je hebt het maximum aantal grappen bereikt! (" + maxJokes + ")", true);
        els.btn.disabled = true; // Knop uitschakelen zodat je niet verder kan klikken.
        return; // Stop de functie hier.
    }

    // Als we nog mogen, tonen we een laadbericht.
    setStatus("Bezig met grap laden…");

    // De fetch-functie haalt gegevens op van een externe server (API).
    // In dit geval de Chuck Norris Jokes API.
    fetch("https://api.chucknorris.io/jokes/random")
        .then((response) => {
            // response is het antwoord van de server (HTTP).
            // .ok is true als de server "alles ok" zegt (statuscode 200).
            if (!response.ok) {
                // Als het antwoord niet goed is, geven we een foutmelding.
                throw new Error("HTTP " + response.status);
            }
            // Als alles goed ging, zetten we de response om naar JSON.
            // JSON = tekst in een gestructureerde vorm.
            // response.json() maakt er een JavaScript-object van dat we verder kunnen gebruiken.
            return response.json();
        })
        .then((data) => {
            // 'data' is nu een JavaScript-object dat de grap bevat.
            // Als je console.log(data) doet, zie je iets als:
            // {
            //   "categories": [],
            //   "created_at": "...",
            //   "icon_url": "...",
            //   "id": "...",
            //   "updated_at": "...",
            //   "url": "...",
            //   "value": "Dit is de grap"
            // }

            // We willen enkel de grap zelf, die zit in het veld "value".
            els.joke.textContent = data.value; // Grap tonen in HTML.

            // Aantal opgehaalde grappen verhogen.
            jokeCount++;

            // Status updaten met hoeveel grappen er al geladen zijn.
            setStatus("Grap " + jokeCount + " van " + maxJokes + " geladen.");
        })
        .catch((error) => {
            // Als er iets fout gaat (bv. geen internet, server down),
            // komt de code hier terecht.
            console.error(error); // Voor ontwikkelaars: fout in de console tonen.
            setStatus("Er ging iets mis bij het laden van de grap.", true);
        });
}

// Knop koppelen aan de fetchJoke functie.
// Telkens als je klikt, wordt fetchJoke uitgevoerd.
els.btn.addEventListener("click", fetchJoke);
