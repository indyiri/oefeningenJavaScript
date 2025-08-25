"use strict"

let hondenrassen = new Array("1", "2", "3", "4", "5", "6", "7", "8", "9", "10");

let inputUser = prompt("Geef een random nummer tussen 1 en 10 in");

document.getElementById("demo").innerHTML = hondenrassen[Number(inputUser)-1];