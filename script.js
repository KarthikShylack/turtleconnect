document.addEventListener("DOMContentLoaded", function () {

    const input = document.getElementById("serviceSearch");
    const button = document.getElementById("searchButton");
    const cards = document.querySelectorAll(".service-card");

    function searchService() {

        const value = input.value.trim().toLowerCase();

        if (!value) {
            alert("Please enter a service name.");
            input.focus();
            return;
        }

        let found = false;

        cards.forEach(function (card) {

            const name = card.querySelector("h3")
                .textContent.toLowerCase();

            if (name.includes(value)) {

                card.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                found = true;

            }

        });

        if (!found) {
            alert("Service not found. Please try another service.");
        }

    }

    button.addEventListener("click", searchService);

    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            searchService();
        }

    });

});
