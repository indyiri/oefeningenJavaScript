"use strict"

let hondenrassen = new Array("1", "2", "3", "4", "5", "6", "7", "8", "9", "10");

hondenrassen.unshift("11", "12", "13", "14", "15");

//Verwijdering van een ras aan het einde van de array
let verwijderdeRas1 = hondenrassen.pop();

//Verwijdering van een ras aan het begin van de array
let verwijderdeRas2 = hondenrassen.shift();

console.log(hondenrassen);
document.getElementById("demo").innerHTML = hondenrassen.join(", ");
document.getElementById("demo1").innerHTML = verwijderdeRas1;
document.getElementById("demo2").innerHTML = verwijderdeRas2;