"use strict";
// Zet de "strict mode" aan: hierdoor schrijft JavaScript strenger
// en geeft het sneller fouten weer (bv. bij het gebruik van een
// niet-gedeclareerde variabele).

/**
 * Configuratie voor de OpenWeather API
 * Dit object bevat alle instellingen die we nodig hebben
 * om de API correct aan te spreken.
 */
const CONFIG = {
    apiKey: "a7628b0f079cb0bec87924bed195e981", // <-- jouw persoonlijke API-sleutel
    units: "metric", // gebruik metric stelsel (°C, m/s)
    lang: "nl"       // taal van de API-resultaten (bv. "nl" = Nederlands)
};

/**
 * "els" (afkorting van "elements") bevat verwijzingen naar
 * HTML-elementen die we in de pagina willen aanpassen.
 * Hierdoor kunnen we later makkelijk de inhoud (textContent)
 * wijzigen zonder steeds document.getElementById te typen.
 */
const els = {
    status: document.getElementById("status"),          // statusbalk voor meldingen
    locatie: document.getElementById("locatieLabel"),   // naam van de stad/land
    temp: document.getElementById("temp"),              // temperatuur
    humidity: document.getElementById("humidity"),      // luchtvochtigheid
    wind: document.getElementById("wind"),              // windsnelheid
    btnMijnLocatie: document.getElementById("btnMijnLocatie"), // knop: mijn locatie
    btnBrussel: document.getElementById("btnBrussel"),  // knop: Brussel
    btnAntwerpen: document.getElementById("btnAntwerpen") // knop: Antwerpen
};

/**
 * Toon een statusboodschap aan de gebruiker.
 * - msg = tekst die getoond wordt
 * - isError = true of false (standaard false), bepaalt of het rood (fout) of grijs (info) wordt
 */
function setStatus(msg, isError = false) {
    els.status.textContent = msg;                      // zet tekst in status-element
    els.status.classList.toggle("muted", !isError);    // voeg of verwijder "muted"-class
    els.status.style.color = isError ? "#b00020" : "#666"; // kleur: rood bij fout, grijs anders
}

/**
 * Bouw de URL om de weergegevens van OpenWeather op te vragen.
 * Je geeft latitude (lat) en longitude (lon) mee en de functie
 * plakt alle parameters samen tot een volledige API-link.
 */
function buildUrl(lat, lon) {
    const { apiKey, units, lang } = CONFIG; // haalt waarden uit CONFIG
    // encodeURIComponent zorgt dat speciale tekens correct in de URL komen
    return `https://api.openweathermap.org/data/2.5/weather?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&appid=${encodeURIComponent(apiKey)}&units=${encodeURIComponent(units)}&lang=${encodeURIComponent(lang)}`;
}

/**
 * Haal de weergegevens op van de API en toon ze in de pagina.
 */
function fetchWeather(lat, lon) {
    setStatus("Bezig met laden…"); // eerst tonen dat we bezig zijn

    // Met fetch() vragen we de URL op die we met buildUrl() maakten
    fetch(buildUrl(lat, lon))
        .then((response) => {
            // Als de server geen "ok" antwoord gaf (bv. foutcode 404),
            // dan gooien we een fout zodat we in de catch terechtkomen.
            if (!response.ok) {
                throw new Error(`HTTP ${response.status} — Kon de weersdata niet ophalen.`);
            }
            // response.json() zet de ruwe JSON tekst om naar een JS-object
            return response.json();
        })
        .then((data) => {
            // --- Hier werken we met het JSON-object van de API ---

            // data.name = naam van de stad
            // data.sys.country = landcode
            els.locatie.textContent =
                [data?.name, data?.sys?.country] // gebruik "optional chaining" ?.
                    .filter(Boolean)             // verwijder lege waarden
                    .join(", ")                  // plak stad + land aan elkaar
                || "Onbekende locatie";          // fallback als niets gevonden

            // Temperatuur in °C
            const tempC = data?.main?.temp;
            els.temp.textContent = (typeof tempC === "number")
                ? `${Math.round(tempC)} °C`
                : "—"; // als geen getal, toon streepje

            // Luchtvochtigheid in %
            const rh = data?.main?.humidity;
            els.humidity.textContent = (typeof rh === "number")
                ? `${rh} %`
                : "—";

            // Windsnelheid: API geeft m/s, wij zetten om naar km/u
            const windMps = data?.wind?.speed;
            if (typeof windMps === "number") {
                const windKmh = Math.round(windMps * 3.6);
                els.wind.textContent = `${windKmh} km/u`;
            } else {
                els.wind.textContent = "—";
            }

            setStatus("Succesvol geladen."); // klaar en geslaagd
        })
        .catch((error) => {
            // Als er ergens een fout gebeurt, komen we hier terecht
            console.error(error); // toon fout in de console
            setStatus(error.message || "Er ging iets mis bij het laden van de weersdata.", true);
        });
}

/**
 * Vraag de huidige locatie van de gebruiker op via de Geolocation API
 */
function fetchMijnLocatie() {
    // Check of de browser Geolocation ondersteunt
    if (!navigator.geolocation) {
        setStatus("Geolocation wordt niet ondersteund door deze browser.", true);
        return;
    }

    setStatus("Locatie wordt opgehaald…");

    // getCurrentPosition vraagt toestemming aan de gebruiker
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            // Als het lukt: roep fetchWeather() op met lat/lon van de gebruiker
            fetchWeather(pos.coords.latitude, pos.coords.longitude);
        },
        (err) => {
            // Als het mislukt: toon foutmelding
            setStatus("Kon je locatie niet ophalen: " + err.message, true);
        }
    );
}

/**
 * Koppel de knoppen in HTML aan functies
 */
els.btnMijnLocatie.addEventListener("click", fetchMijnLocatie);
// Brussel centrum (coördinaten ongeveer)
els.btnBrussel.addEventListener("click", () => fetchWeather(50.8503, 4.3517));
// Antwerpen centrum (coördinaten ongeveer)
els.btnAntwerpen.addEventListener("click", () => fetchWeather(51.2194, 4.4025));

// Wanneer de webpagina volledig geladen is, start meteen met je huidige locatie
document.addEventListener("DOMContentLoaded", fetchMijnLocatie);
