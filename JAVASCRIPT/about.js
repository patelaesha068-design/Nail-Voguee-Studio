
/* =====================================
   NAIL VOGUEE STUDIO
   ABOUT PAGE JAVASCRIPT
===================================== */

// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuBtn.textContent = isOpen ? "✕" : "☰";

    menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close mobile menu after clicking a link
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


// Passion Popup
const passionBtn = document.getElementById("passionBtn");
const passionModal = document.getElementById("passionModal");
const closeModal = document.getElementById("closeModal");


// Open Popup
passionBtn.addEventListener("click", function () {

    passionModal.classList.add("show");

});


// Close Popup
closeModal.addEventListener("click", function () {

    passionModal.classList.remove("show");

});


// Close popup when clicking outside
passionModal.addEventListener("click", function (event) {

    if (event.target === passionModal) {

        passionModal.classList.remove("show");

    }

});


// Close popup with Escape key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        passionModal.classList.remove("show");

    }

});
