
// Project information
const projectName = "WDDM 126 Final Project";

// Function to display project information
function showProjectInfo() {
    const dateElement = document.getElementById("date");

    if (dateElement) {
        const currentDate = dayjs().format("MMMM D, YYYY");
        dateElement.textContent = projectName + " | " + currentDate;
    }
}

// Run the function when the page loads
document.addEventListener("DOMContentLoaded", showProjectInfo);

