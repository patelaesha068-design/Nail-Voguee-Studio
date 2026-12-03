
const contactForm = document.getElementById("contactForm");
const successPopup = document.getElementById("successPopup");
const popupClose = document.getElementById("popupClose");
const popupOk = document.getElementById("popupOk");

// Open success popup after form validation
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    successPopup.classList.add("show");
});

// Close popup
function closePopup() {
    successPopup.classList.remove("show");
    contactForm.reset();
}

popupClose.addEventListener("click", closePopup);
popupOk.addEventListener("click", closePopup);

// Close popup when clicking outside
successPopup.addEventListener("click", function (event) {
    if (event.target === successPopup) {
        closePopup();
    }
});

// Close popup using Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closePopup();
    }
});
