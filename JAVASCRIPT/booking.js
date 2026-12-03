
const bookNowButton = document.getElementById("homeBookNow");
const heroBookButton = document.getElementById("heroBookNow");

const bookingPopup = document.getElementById("bookingPopup");
const closeBookingPopup = document.getElementById("closeBookingPopup");

const bookingForm = document.getElementById("homeBookingForm");
const bookingDate = document.getElementById("homeDate");

const successBox = document.getElementById("homeBookingSuccess");
const successMessage = document.getElementById("homeSuccessMessage");

const successDone = document.getElementById("successDone");

// Get today's date
function getTodayDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Prevent selecting past dates
bookingDate.min = getTodayDate();

// Open booking popup
function openBookingPopup(event) {
    if (event) {
        event.preventDefault();
    }

    bookingPopup.classList.add("active");
    document.body.style.overflow = "hidden";
}

// Close booking popup
function closePopup() {
    bookingPopup.classList.remove("active");
    document.body.style.overflow = "";

    // Reset form and success message
    bookingForm.reset();

    bookingForm.style.display = "block";
    successBox.classList.remove("show");

    bookingDate.min = getTodayDate();
}

// Book Now button in navigation
bookNowButton.addEventListener("click", openBookingPopup);

// Book Appointment button in hero section
heroBookButton.addEventListener("click", openBookingPopup);

// Close using X button
closeBookingPopup.addEventListener("click", closePopup);

// Close using Done button
successDone.addEventListener("click", closePopup);

// Close when clicking outside popup
bookingPopup.addEventListener("click", function (event) {
    if (event.target === bookingPopup) {
        closePopup();
    }
});

// Close popup using Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && bookingPopup.classList.contains("active")) {
        closePopup();
    }
});

// Booking form submission
bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("homeName").value.trim();
    const phone = document.getElementById("homePhone").value.trim();
    const email = document.getElementById("homeEmail").value.trim();

    const service = document.getElementById("homeService").value;
    const date = bookingDate.value;
    const time = document.getElementById("homeTime").value;

    // Validate name
    if (name.length < 2) {
        alert("Please enter a valid name.");
        return;
    }

    // Validate phone number
    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    // Validate email
    if (!email) {
        alert("Please enter your email address.");
        return;
    }

    // Validate date
    if (!date || date < getTodayDate()) {
        alert("Please select a valid appointment date.");
        return;
    }

    // Validate service and time
    if (!service || !time) {
        alert("Please select a service and appointment time.");
        return;
    }

    // Display booking information
    successMessage.textContent =
        "Thank you, " + name +
        "! Your appointment request has been received.";

    document.getElementById("successService").textContent = service;
    document.getElementById("successDate").textContent = date;
    document.getElementById("successTime").textContent = time;

    // Hide booking form
    bookingForm.style.display = "none";

    // Show success animation
    successBox.classList.add("show");

});
