// Show a friendly message when the visitor clicks the button.
const helloButton = document.getElementById("hello-button");

helloButton.addEventListener("click", function () {
    alert("Hello! Thank you for visiting my portfolio.");
});

// Automatically show the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();
