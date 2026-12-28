// TURTLE CONNECT

document.addEventListener("DOMContentLoaded", function () {

    // SEARCH FUNCTION

    const searchInput = document.querySelector(".search-box input");
    const searchButton = document.querySelector(".search-box button");

    searchButton.addEventListener("click", function () {

        const searchValue = searchInput.value.trim();

        if (searchValue === "") {
            alert("Please enter a service name.");
            return;
        }

        const services = document.querySelectorAll(".service-card");

        let found = false;

        services.forEach(function (service) {

            const serviceName = service.querySelector("h3").textContent.toLowerCase();

            if (serviceName.includes(searchValue.toLowerCase())) {
                service.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                service.style.borderColor = "#ff7a00";
                found = true;
            }

        });

        if (!found) {
            alert("Service not found. Please try another service.");
        }

    });


    // ENTER KEY SEARCH

    searchInput.addEventListener("keypress", function (event) {

        if (event.key === "Enter") {
            searchButton.click();
        }

    });


    // SERVICE CARD CLICK

    document.querySelectorAll(".service-card").forEach(function (card) {

        card.addEventListener("click", function () {

            const serviceName = card.querySelector("h3").textContent;

            alert("You selected: " + serviceName);

        });

    });

});
