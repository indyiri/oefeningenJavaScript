"use strict";

const els = {
    status: document.getElementById("status"),
    joke: document.getElementById("joke"),
    btn: document.getElementById("btnJoke")
};

let jokeCount = 0;
const maxJokes = 5;

// Jouw RapidAPI-key
const RAPID_API_KEY = "0416dfd283mshe25fe3957a1c434p1a1009jsn9d60303e5eb7";

function setStatus(msg, isError = false) {
    els.status.textContent = msg;
    els.status.classList.toggle("muted", !isError);
    els.status.style.color = isError ? "#b00020" : "#666";
}

function fetchJoke() {
    if (jokeCount >= maxJokes) {
        setStatus(`Je hebt het maximum aantal grappen bereikt! (${maxJokes})`, true);
        els.btn.disabled = true;
        return;
    }

    setStatus("Bezig met grap laden…");

    fetch("https://dad-jokes.p.rapidapi.com/random/joke", {
        method: "GET",
        headers: {
            "X-RapidAPI-Key": RAPID_API_KEY,
            "X-RapidAPI-Host": "dad-jokes.p.rapidapi.com"
        }
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }
            return response.json();
        })
        .then((data) => {
            // API geeft een grap in data.body[0]
            const setup = data.body?.[0]?.setup || "";
            const punchline = data.body?.[0]?.punchline || "";
            els.joke.textContent = setup + " " + punchline;

            jokeCount++;
            setStatus(`Grap ${jokeCount} van ${maxJokes} geladen.`);
        })
        .catch((error) => {
            console.error(error);
            setStatus("Er ging iets mis bij het laden van de grap.", true);
        });
}

// Knop koppelen
els.btn.addEventListener("click", fetchJoke);
