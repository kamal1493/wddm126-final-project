
// Project information
const projectName = "WDDM 126 Final Project";

// Function to display project information
function showProjectInfo() {
    const message = "My project is working successfully!";

    // Display a message in the terminal
    console.log(message);

    // Display today's date on the webpage
    if (typeof document !== "undefined") {
        const dateElement = document.getElementById("date");

        if (dateElement) {
            dateElement.textContent = "Project: " + projectName;
        }
    }
}

// Run the function
showProjectInfo();
