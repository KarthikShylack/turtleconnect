document.addEventListener("DOMContentLoaded", function () {

    // Search functionality
    const searchForm = document.querySelector(".search-box");

    if (searchForm) {
        searchForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const input = searchForm.querySelector("input");
            const searchValue = input.value.trim().toLowerCase();

            const cards = document.querySelectorAll(".service-card");
            let found = false;

            cards.forEach(card => {
                const text = card.innerText.toLowerCase();

                if (text.includes(searchValue) || searchValue === "") {
                    card.style.display = "block";
                    found = true;
                } else {
                    card.style.display = "none";
                }
            });

            document.querySelector("#services")?.scrollIntoView({
                behavior: "smooth"
            });

            if (!found) {
                showToast("No services found. Try another search!");
            }
        });
    }

    // Modal functionality
    const modal = document.querySelector(".modal");

    document.querySelectorAll("[data-modal]").forEach(button => {
        button.addEventListener("click", function () {
            if (modal) {
                modal.classList.add("active");
            }
        });
    });

    // Close modal when clicking outside
    if (modal) {
        modal.addEventListener("click", function (e) {
            if (e.target === modal) {
                modal.classList.remove("active");
            }
        });
    }

    // Toast message
    function showToast(message) {
        let toast = document.querySelector(".toast");

        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }

    // Current year
    const year = document.querySelector("#year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
