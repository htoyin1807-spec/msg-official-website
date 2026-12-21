// MSG Official Website JavaScript

// Welcome message
console.log("Welcome to the MSG Official Website!");

// Mobile menu message
function showWelcome() {
    alert("Welcome to the Muslim Students Guard, FUT Minna!");
}

// Current year in the footer
const year = new Date().getFullYear();

const footerYear = document.getElementById("year");

if (footerYear) {
    footerYear.textContent = year;
}

// Language selection
function changeLanguage(language) {
    alert("Selected language: " + language);
}
