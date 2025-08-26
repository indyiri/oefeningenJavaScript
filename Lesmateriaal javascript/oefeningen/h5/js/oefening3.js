"use strict";

const input = document.getElementById("inputText");
const showBtn = document.getElementById("showBtn");
const clearBtn = document.getElementById("clearBtn");
const output = document.getElementById("output");

function showText() {
    let text = input.value.trim();
    if (text === "") {
        alert("Vul eerst tekst in!");
        input.focus();
        return;
    }

    // Bestaande spans terugzetten naar zwart
    const spans = output.querySelectorAll("span");
    spans.forEach(span => {
        span.style.color = "black";
        span.style.fontWeight = "normal";
    });

    // Nieuw stuk toevoegen en rood/vet maken
    const newSpan = document.createElement("span");
    newSpan.textContent = text;
    newSpan.style.color = "red";
    newSpan.style.fontWeight = "bold";

    output.append(" ", newSpan);

    input.value = "";
    input.focus();
}

showBtn.addEventListener("click", showText);

clearBtn.addEventListener("click", () => {
    output.innerHTML = "";
    input.focus();
});

// Enter-toets activeert 'Tonen'
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault(); // voorkomt dat Enter een submit of refresh triggert
        showBtn.click();
    }
});
