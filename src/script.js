
// Project information
const projectName = "WDDM 126 Final Project";

// Use Day.js in the browser or Node.js
let dateLibrary;

if (typeof dayjs !== "undefined") {
    dateLibrary = dayjs;
} else if (typeof require === "function") {
    dateLibrary = require("dayjs");
}

// Function to display project information
function showProjectInfo() {
    const currentDate = dateLibrary
        ? dateLibrary().format("MMMM D, YYYY")
        : new Date().toLocaleDateString("en-US");

    const message = projectName + " | " + currentDate;

    // Display information on the webpage
    if (typeof document !== "undefined") {
        const dateElement = document.getElementById("date");

        if (dateElement) {
            dateElement.textContent = message;
        }
    }

    // Display information in the terminal
    console.log(message);
}

// Run in the browser or Node.js
if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", showProjectInfo);
} else {
    showProjectInfo();
}
