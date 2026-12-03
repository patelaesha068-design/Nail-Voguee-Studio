
function bookService(serviceName) {
    const bookingPage = "booking.html";
    const selectedService = encodeURIComponent(serviceName);

    window.location.href =
        `${bookingPage}?service=${selectedService}`;
}
