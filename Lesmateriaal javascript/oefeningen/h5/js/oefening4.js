"use strict";

const title = document.getElementById("title");
const paragraphs = document.querySelectorAll("p");
const biggerBtn = document.getElementById("biggerBtn");
const smallerBtn = document.getElementById("smallerBtn");

biggerBtn.addEventListener("click", () => {
    title.style.fontSize = "48px";
    paragraphs.forEach(p => p.style.fontSize = "24px");
});

smallerBtn.addEventListener("click", () => {
    title.style.fontSize = "22px";
    paragraphs.forEach(p => p.style.fontSize = "14px");
});
