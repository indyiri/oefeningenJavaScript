"use strict";

let departementen = new Array();
departementen[0] = "Business";
departementen[1] = "Digital";
departementen[2] = "Education";
departementen[3] = "Green & Tech";
departementen[4] = "Healthcare";
departementen[5] = "Mad";

let howManyDepartments = departementen.length;

console.log(howManyDepartments);








//Voorbeeld 'for..in lus' van pagina 16 H3

let persoon = {voornaam:"Indy", naam:"Iri", mailadres:"indyiri@gmail.com"};
let uitkomst = "";
let eigenschap;

persoon.nationaliteit = "Belg";
delete persoon.mailadres;

for (eigenschap in persoon) {
    uitkomst = uitkomst + persoon[eigenschap] + " ";
}
document.getElementById("demo").innerHTML = uitkomst;







//Voorbeeld object methods

let game = {
    titel: "Assassin’s Creed Valhalla",
    editie: "Drakkar Edition",
    volledige_titel: function() {
    return this.titel + "-" + this.editie;
    }
};

// Resultaat in html-element bevat de eigenlijke titel en editie.
document.getElementById("uitkomst1").innerHTML = game.volledige_titel();
// Resultaat in html-element bevat de functiedefinitie
document.getElementById("uitkomst2").innerHTML = game.volledige_titel;
