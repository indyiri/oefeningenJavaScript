"use strict"

//Elementen verwijderen
let cijfers = [1, 2, 3, 4, 5];
let verwijderd = cijfers.splice(2, 2); // vanaf index 2, verwijder 2 elementen

console.log(cijfers);   // [1, 2, 5]
console.log(verwijderd); // [3, 4]


//Elementen toevoegen
let dieren = ["hond", "kat", "vis"];
dieren.splice(1, 0, "papegaai", "konijn"); // op index 1, verwijder 0, voeg 2 toe

console.log(dieren); // ["hond", "papegaai", "konijn", "kat", "vis"]


//Elementen vervangen
let kleuren = ["rood", "groen", "blauw"];
kleuren.splice(1, 1, "geel", "paars"); // vanaf index 1, verwijder 1, voeg 2 toe

console.log(kleuren); // ["rood", "geel", "paars", "blauw"]
