"use strict"

let departementen = [
    "Digital",
    "Business",
    "Education",
    "Green & Tech",
    "Healthcare",
    "Mad"
];

departementen.push("Multimedia");
departementen.push("Communicatie");

console.log(departementen);

let departementenAlsEenString = departementen.join("<br>");

document.getElementById("departementen").innerHTML = departementenAlsEenString;

