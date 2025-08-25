"use strict"

let today = new Date();
let currentYear = today.getFullYear();
let currentMonth = today.getMonth();  //januari = 0, december = 11

let januari = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];

let februari = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28];

let maart = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];

let april = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];

let mei = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];

let juni = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];

let juli = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];

let augustus = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];

let september = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];

let oktober = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];

let november = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];

let december = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];

let month;

switch (currentMonth) {
    case 0:
        month = januari;
        break;
    case 1:
        month = februari;
        break;
    case 2:
        month = maart;
        break;
    case 3:
        month = april;
        break;
    case 4:
        month = mei;
        break;
    case 5:
        month = juni;
        break;
    case 6:
        month = juli;
        break;
    case 7:
        month = augustus;
        break;
    case 8:
        month = september;
        break;
    case 9:
        month = oktober;
        break;
    case 10:
        month = november;
        break;
    case 11:
        month = december;
        break;
    default:
        console.log("Ongeldige maandindex");
}

console.log(month.length);



let weekdays = ["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Zaterdag", "Zondag"];


for (let i = 0; i < month.length; i++) {
    let dagVanDeMaand = month[i].toString().padStart(2, "0");
    let maand = (currentMonth + 1).toString().padStart(2, "0");

    let datum = new Date(currentYear, currentMonth, month[i]);

    let weekdagIndex = datum.getDay();
    let verbeterdeWeekdagIndex = (weekdagIndex + 6) % 7;
    let weekdag = weekdays[verbeterdeWeekdagIndex];

    console.log(weekdag + ", " + dagVanDeMaand + "/" + maand + "/" + currentYear.toString());
}
