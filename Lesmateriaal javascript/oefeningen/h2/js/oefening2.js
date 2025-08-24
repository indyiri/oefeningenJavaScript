"use strict"

let zin1;
let zin2;
let zin3;

zin1 = "Dit is de eerste zin.";
zin2 = "Dit is de tweede zin.";
zin3 = "Dit is de derde zin.";

let zin4 = zin1 + " " + zin2 + " " + zin3;

document.getElementById("eerste_paragraaf").innerHTML = zin4;
alert(zin4);