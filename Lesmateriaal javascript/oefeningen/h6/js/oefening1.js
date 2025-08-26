"use strict";

/**
 * Configuratie voor OpenWeather API
 * Hier zetten we de instellingen die nodig zijn om de juiste data op te vragen.
 * - lat/lon: geografische coördinaten van Genk (België)
 * - apiKey: jouw persoonlijke API-sleutel van OpenWeather (nodig om toegang te krijgen)
 * - units: "metric" betekent dat we Celsius en meter/sec willen (ipv Kelvin en miles)
 * - lang: "nl" betekent dat we de beschrijving in het Nederlands krijgen
 */
const CONFIG = {
    lat: 50.9650,                     // Breedtegraad van Genk
    lon: 5.5000,                      // Lengtegraad van Genk
    apiKey: "a7628b0f079cb0bec87924bed195e981", // API-sleutel (altijd geheim houden)
    units: "metric",                  // Gebruik °C voor temperatuur
    lang: "nl"                        // Gebruik Nederlands voor beschrijving
};

/**
 * We maken een object 'els' dat verwijzingen bevat naar HTML-elementen.
 * Zo kunnen we later gemakkelijk tekst toevoegen of wijzigen op de pagina.
 */
const els = {
    status: document.getElementById("status"),       // Label voor meldingen of foutjes
    locatie: document.getElementById("locatieLabel"),// Label voor locatie (bv. "Genk, BE")
    temp: document.getElementById("temp"),           // Label voor temperatuur
    humidity: document.getElementById("humidity"),   // Label voor vochtigheid
    wind: document.getElementById("wind"),           // Label voor windsnelheid
    reload: document.getElementById("reload")        // Knop om opnieuw te laden
};

/**
 * Helperfunctie om de status (info of foutmelding) te tonen.
 * - msg: de boodschap die getoond wordt
 * - isError: standaard false, maar true als het om een fout gaat
 */
function setStatus(msg, isError = false) {
    els.status.textContent = msg;                  // Zet de tekst in het status-label
    els.status.classList.toggle("muted", !isError);// CSS-class aanpassen (visueel verschil)
    els.status.style.color = isError ? "#b00020" : "#666"; // Rood bij fout, grijs anders
}

/**
 * Bouwt de URL op waarmee we data bij OpenWeather kunnen ophalen.
 * De waarden komen uit de CONFIG.
 * encodeURIComponent(...) zorgt ervoor dat er geen rare tekens in de URL komen.
 */
function buildUrl() {
    const { lat, lon, apiKey, units, lang } = CONFIG; // Haalt waarden uit CONFIG
    // Controle of er wel een API-sleutel is ingevuld
    if (!apiKey || apiKey === "PLAATS_HIER_JE_KEY") {
        throw new Error("Je moet eerst je OpenWeather API-key invullen in script.js.");
    }
    // Volledige URL teruggeven
    return `https://api.openweathermap.org/data/2.5/weather?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&appid=${encodeURIComponent(apiKey)}&units=${encodeURIComponent(units)}&lang=${encodeURIComponent(lang)}`;
}

/**
 * Haalt de weerdata op via de API en vult de HTML met de juiste waarden.
 */
function fetchWeather() {
    let url;
    try {
        url = buildUrl(); // Probeer de URL te bouwen
    } catch (e) {
        setStatus(e.message, true); // Als er een fout is (bv. geen API-key), toon foutmelding
        return;                     // Stop hier de functie
    }

    setStatus("Bezig met laden…");  // Laat weten dat we data aan het ophalen zijn

    // fetch(...) haalt data van een URL
    fetch(url)
        .then((response) => {
            // Controleer of de server een geldige reactie geeft
            if (!response.ok) {
                throw new Error(`HTTP ${response.status} — Kon de weersdata niet ophalen.`);
            }
            // Zet de server-antwoord (JSON) om naar een JS-object
            return response.json();
        })
        .then((data) => {
            // --- Vanaf hier hebben we echte JSON-data binnen ---
            // data is nu een JavaScript object

            // Locatie: probeer naam van de stad en landcode te tonen
            const locationLabel = [data?.name, data?.sys?.country]
                    .filter(Boolean) // filtert lege waarden eruit
                    .join(", ")      // voegt ze samen met een komma
                || "Onbekende locatie"; // als niets bekend is
            els.locatie.textContent = locationLabel;

            // Temperatuur in Celsius
            const tempC = data?.main?.temp; // ?. betekent: alleen lezen als het bestaat
            els.temp.textContent = (typeof tempC === "number")
                ? `${Math.round(tempC)} °C` // Afronden en tonen
                : "—";                      // Streepje als geen data

            // Vochtigheid in %
            const rh = data?.main?.humidity;
            els.humidity.textContent = (typeof rh === "number")
                ? `${rh} %`
                : "—";

            // Windsnelheid (omrekenen van m/s naar km/u)
            const windMps = data?.wind?.speed;
            if (typeof windMps === "number") {
                const windKmh = Math.round(windMps * 3.6); // Omrekenen
                els.wind.textContent = `${windKmh} km/u`;
            } else {
                els.wind.textContent = "—";
            }

            setStatus("Succesvol geladen."); // Alles is goed gegaan
        })
        .catch((error) => {
            // Deze code wordt uitgevoerd als er iets misloopt
            console.error(error); // Fout ook in de console loggen (voor ontwikkelaars)
            setStatus(error.message || "Er ging iets mis bij het laden van de weersdata.", true);
        });
}

/**
 * Koppel de knop "reload" zodat bij klikken de data opnieuw wordt opgehaald.
 */
els.reload.addEventListener("click", fetchWeather);

/**
 * Zodra de pagina volledig is geladen (DOMContentLoaded),
 * haal meteen de weerdata op (zodat gebruiker niets hoeft te doen).
 */
document.addEventListener("DOMContentLoaded", fetchWeather);

