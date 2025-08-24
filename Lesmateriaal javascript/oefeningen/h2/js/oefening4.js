"use strict"

let zin = "Ik wil een koekje";
let koekje = "koekje";
let lengteVanHetWoordKoekje = koekje.length;
let verbeterdeZin = zin.substring(0, zin.length - lengteVanHetWoordKoekje) + "lasagne van PXL-catering";

console.log(verbeterdeZin.toUpperCase());
document.getElementById("eersteParagraaf").innerHTML = verbeterdeZin.toUpperCase();