
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// Mobile navigation menu
menuToggle.addEventListener("click", function () {

    mainNav.classList.toggle("open");

    if (mainNav.classList.contains("open")) {
        menuToggle.textContent = "×";
    } else {
        menuToggle.textContent = "☰";
    }

});

// Close menu after clicking a link
const navLinks = mainNav.querySelectorAll("a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {
        mainNav.classList.remove("open");
        menuToggle.textContent = "☰";
    });

});

// Automatically update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();
