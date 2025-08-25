"use strict";

//Voorbeeld GET
document.getElementById('ophalen').addEventListener('click',
    getRandomUser);

function getRandomUser(){
    fetch('https://randomuser.me/api')
        .then(function(response) {
            return response.json()
        })
        .then(function(data) {
            document.getElementById('naam').innerHTML =
                data.results[0].name.first + ' ' + data.results[0].name.last;
            document.getElementById('email').innerHTML =
                data.results[0].email;
            document.getElementById('foto').src =
                data.results[0].picture.large;
        })
        .catch(function(error) {
            console.log(error)
        })
}



//Voorbeeld POST
document.getElementById('toevoegenPost').addEventListener
('submit', toevoegenPost);

function toevoegenPost(e) {
    e.preventDefault();

    fetch('http://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        },
        body: JSON.stringify({
            title: document.getElementById('titel').value,
            body: document.getElementById('inhoud').value,
            userId: 5
        })
    })
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.log(error))
}






//Voorbeeld van get-request van JSON-server pdf-bestand
// URL van de JSON-server
const apiUrl = 'http://localhost:3000/users';
// Fetch-verzoek met een GET-methode
fetch(apiUrl)
    .then(response => {
// Controleer of het antwoord succesvol is
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
// Gegevens omzetten naar JSON
        return response.json();
    })
    .then(data => {
// Verwerken van de ontvangen gegevens
        console.log('Gebruikersgegevens:', data);
// Hier kun je de ontvangen gegevens verder verwerken
    })
    .catch(error => {
// Vang eventuele fouten op tijdens het ophalen van gegevens
        console.error('Er is een fout opgetreden bij het ophalen van gegevens:', error);
    });


//Voorbeeld van post-request van JSON-server pdf-bestand
// URL van de JSON-server
const apiUrl = 'http://localhost:3000/users';
// Gegevens die je wilt toevoegen
const newUser = {
    name: 'Nieuwe Gebruiker'
};
// Fetch-verzoek met een POST-methode
fetch(apiUrl, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(newUser)
})
    .then(response => {
// Controleer of het antwoord succesvol is
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
// Gegevens omzetten naar JSON
        return response.json();
    })
    .then(data => {
// Verwerken van de ontvangen gegevens (in dit geval de bevestiging van de toegevoegde gebruiker)
        console.log('Toegevoegde gebruiker:', data);
// Hier kun je de ontvangen gegevens verder verwerken
    })
    .catch(error => {
// Vang eventuele fouten op tijdens het uitvoeren van het POST-verzoek
        console.error('Er is een fout opgetreden bij het uitvoeren van het POST verzoek:', error);
    });




//Voorbeeld van fetch-request van json-server pdf-bestand aan de hand van ID
// ID van de gebruiker die je wilt ophalen
const userId = 1;
// URL van de JSON-server met het specifieke gebruikers-ID
const apiUrl = `http://localhost:3000/users/${userId}`;
// Fetch-verzoek met een GET-methode
fetch(apiUrl)
    .then(response => {
// Controleer of het antwoord succesvol is
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
// Gegevens omzetten naar JSON
        return response.json();
    })
    .then(data => {
// Verwerken van de ontvangen gebruikersgegevens
        console.log('Opgehaalde gebruiker:', data);
// Hier kun je de ontvangen gegevens verder verwerken
    })
    .catch(error => {
// Vang eventuele fouten op tijdens het ophalen van de gebruiker
        console.error('Er is een fout opgetreden bij het ophalen van de gebruiker:',
            error);  });




//Voorbeeld van fetch-request van json-server pdf-bestand aan de hand van naam
// Naam van de gebruiker die je wilt ophalen
const userName = 'John Doe';
// URL van de JSON-server met de specifieke gebruikersnaam
const apiUrl =
    `http://localhost:3000/users?name=${encodeURIComponent(userName)}`;
// Fetch-verzoek met een GET-methode
fetch(apiUrl)
    .then(response => {
// Controleer of het antwoord succesvol is
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
// Gegevens omzetten naar JSON
        return response.json();
    })
    .then(data => {
// Verwerken van de ontvangen gebruikersgegevens
        console.log('Opgehaalde gebruiker:', data);
// Hier kun je de ontvangen gegevens verder verwerken
    })
    .catch(error => {
// Vang eventuele fouten op tijdens het ophalen van de gebruiker
        console.error('Er is een fout opgetreden bij het ophalen van de gebruiker:',
            error);  });