document.addEventListener("DOMContentLoaded", function () {

    // SERVICE SEARCH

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
            const name = card.querySelector("h3").textContent.toLowerCase();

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


    // REGISTER POPUP

    const registerModal = document.getElementById("registerModal");
    const registerButtons = document.querySelectorAll(".register");
    const closeRegister = document.getElementById("closeRegister");

    registerButtons.forEach(function (button) {
        button.addEventListener("click", function (event) {
            event.preventDefault();
            registerModal.style.display = "flex";
        });
    });

    closeRegister.addEventListener("click", function () {
        registerModal.style.display = "none";
    });

    registerModal.addEventListener("click", function (event) {
        if (event.target === registerModal) {
            registerModal.style.display = "none";
        }
    });


    // REGISTRATION ROLE SELECTION

    document.getElementById("customerRegister").addEventListener("click", function () {
        alert("Customer Registration – Coming Next!");
    });

    document.getElementById("providerRegister").addEventListener("click", function () {
        alert("Service Provider Registration – Coming Next!");
    });

});
