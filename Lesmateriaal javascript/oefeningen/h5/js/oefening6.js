"use strict";

const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

addBtn.addEventListener("click", () => {
    let item = input.value.trim();
    if (item === "") {
        alert("Voer een geldig item in!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = item + " ";

    const removeBtn = document.createElement("a");
    removeBtn.href = "#";
    removeBtn.textContent = "[verwijder]";

    li.appendChild(removeBtn);
    list.appendChild(li);

    input.value = "";
});
