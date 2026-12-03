
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryCards = document.querySelectorAll(".gallery-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Remove active style from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active style to clicked button
        button.classList.add("active");

        const filterValue = button.dataset.filter;

        galleryCards.forEach(card => {
            const category = card.dataset.category;

            if (filterValue === "all" || category === filterValue) {
                card.classList.remove("hide");

                // Restart popup animation
                card.classList.remove("show");
                void card.offsetWidth;
                card.classList.add("show");
            } else {
                card.classList.add("hide");
                card.classList.remove("show");
            }
        });
    });
});
