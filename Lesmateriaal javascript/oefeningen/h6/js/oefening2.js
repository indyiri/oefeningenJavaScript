"use strict";

/**
 * Configuratie voor OpenWeather API
 * Dit object bevat alle instellingen die we nodig hebben
 * - apiKey: jouw persoonlijke sleutel om de API te mogen gebruiken
 * - units: 'metric' = graden Celsius en meters/seconde (wind)
 * - lang: 'nl' = Nederlandse taal voor de beschrijving
 */
const CONFIG = {
    apiKey: "a7628b0f079cb0bec87924bed195e981", // <-- jouw eigen API-key
    units: "metric",
    lang: "nl"
};

/**
 * We maken een object 'els' waarin we alle belangrijke HTML-elementen opslaan.
 * Zo kunnen we deze later makkelijk gebruiken zonder telkens getElementById te herhalen.
 */
const els = {
    status: document.getElementById("status"),       // veld voor status- of foutmeldingen
    locatie: document.getElementById("locatieLabel"),// naam van stad/land
    temp: document.getElementById("temp"),           // temperatuur
    humidity: document.getElementById("humidity"),   // luchtvochtigheid
    wind: document.getElementById("wind"),           // windsnelheid
    reload: document.getElementById("reload")        // knop om handmatig opnieuw te laden
};

/**
 //Helperfunctie om berichten (status/fout) te tonen
 // @param msg: de tekst die getoond wordt
 // @param isError: optioneel, standaard false. Als true → rode foutmelding
 */
function setStatus(msg, isError = false) {
    els.status.textContent = msg;                     // toon bericht in het status-element
    els.status.classList.toggle("muted", !isError);   // toggle CSS-class "muted" als het geen fout is
    els.status.style.color = isError ? "#b00020" : "#666"; // rood bij fout, grijs bij gewoon bericht
}

/**
 // Bouwt de volledige URL om data op te vragen bij de OpenWeather API
 // @param lat: latitude (breedtegraad)
 // @param lon: longitude (lengtegraad)
 */
function buildUrl(lat, lon) {
    const { apiKey, units, lang } = CONFIG; // haal variabelen uit CONFIG

    // Controle: heeft de gebruiker een echte API-key ingevuld?
    if (!apiKey || apiKey === "PLAATS_HIER_JE_KEY") {
        throw new Error("Je moet eerst je OpenWeather API-key invullen in script.js.");
    }

    // Bouw de URL met parameters (lat, lon, apiKey, units, lang)
    return `https://api.openweathermap.org/data/2.5/weather?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&appid=${encodeURIComponent(apiKey)}&units=${encodeURIComponent(units)}&lang=${encodeURIComponent(lang)}`;
}

/**
 * Haalt de weerdata op voor een bepaalde locatie (lat/lon).
 * Dit gebeurt via 'fetch' → stuurt een HTTP-request naar de API.
 */
function fetchWeather(lat, lon) {
    let url;
    try {
        url = buildUrl(lat, lon);   // probeer de URL te maken
    } catch (e) {
        setStatus(e.message, true); // toon fout als geen API-key aanwezig
        return;
    }

    setStatus("Bezig met laden…"); // laat gebruiker weten dat er geladen wordt

    // Voer HTTP-request uit
    fetch(url)
        .then((response) => {
            // Controle: is de HTTP-respons oké (status 200)?
            if (!response.ok) {
                throw new Error(`HTTP ${response.status} — Kon de weersdata niet ophalen.`);
            }
            // Zet de JSON tekst uit de API om naar een JavaScript object
            return response.json();
        })
        .then((data) => {
            // Hier hebben we nu het 'data'-object (JavaScript versie van de JSON van OpenWeather)

            // Locatie tonen (stad + landcode)
            els.locatie.textContent =
                [data?.name, data?.sys?.country].filter(Boolean).join(", ") || "Onbekende locatie";

            // Temperatuur (afgerond in °C)
            const tempC = data?.main?.temp; // haalt waarde uit JSON: data.main.temp
            els.temp.textContent = (typeof tempC === "number") ? `${Math.round(tempC)} °C` : "—";

            // Vochtigheid (%)
            const rh = data?.main?.humidity;
            els.humidity.textContent = (typeof rh === "number") ? `${rh} %` : "—";

            // Wind: omrekenen van meter/seconde naar km/u
            const windMps = data?.wind?.speed;
            if (typeof windMps === "number") {
                const windKmh = Math.round(windMps * 3.6); // 1 m/s = 3.6 km/u
                els.wind.textContent = `${windKmh} km/u`;
            } else {
                els.wind.textContent = "—";
            }

            setStatus("Succesvol geladen."); // alles ging goed
        })
        .catch((error) => {
            // Als er ergens een fout is: log in console en toon foutmelding op scherm
            console.error(error);
            setStatus(error.message || "Er ging iets mis bij het laden van de weersdata.", true);
        });
}

/**
 * Startpunt: vraagt de locatie van de gebruiker op via geolocation
 * en laadt daarna de weerdata voor die coördinaten.
 */
function initWeather() {
    // Controle: ondersteunt de browser geolocatie?
    if (!navigator.geolocation) {
        setStatus("Geolocation wordt niet ondersteund door deze browser.", true);
        return;
    }

    setStatus("Locatie wordt opgehaald…");

    // Vraag de huidige positie van de gebruiker
    navigator.geolocation.getCurrentPosition(
        (position) => {
            // destructuring: haal latitude en longitude uit position.coords
            const { latitude, longitude } = position.coords;
            fetchWeather(latitude, longitude); // vraag weerdata op
        },
        (error) => {
            // als gebruiker weigert of fout optreedt
            setStatus("Kon je locatie niet ophalen: " + error.message, true);
        }
    );
}

// Als gebruiker op de reload-knop klikt, opnieuw laden
els.reload.addEventListener("click", initWeather);

// Zodra de DOM geladen is (HTML klaar), meteen uitvoeren
document.addEventListener("DOMContentLoaded", initWeather);
