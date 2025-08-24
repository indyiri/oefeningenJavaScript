"use strict"

let zin = "Ik wil een koekje";

let eersteKarakter = zin.charAt(0);
let derdeKarakter = zin.charAt(2);
let positieEersteK = zin.indexOf("k");
let positieLaatsteE = zin.lastIndexOf("e");
let lengteZin = zin.length;

console.log(zin);

console.log("Eerste karakter: " + eersteKarakter);
console.log("Derde karakter: " + derdeKarakter);
console.log("Positie eerste \"k\": " + positieEersteK);
console.log("Positie laatste \"e\": " + positieLaatsteE);
console.log("Aantal karakters in de zin: " + lengteZin);