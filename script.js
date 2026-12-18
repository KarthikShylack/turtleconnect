// MOBILE MENU

function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("active");
}

// SEARCH SERVICES

function searchServices() {

    const search = document.getElementById("searchInput").value.trim();

    if (search === "") {
        alert("Please enter a service name.");
        return;
    }

    const cards = document.querySelectorAll(".service-card");

    let found = false;

    cards.forEach(card => {

        const name = card.querySelector("h3").innerText.toLowerCase();

        if (name.includes(search.toLowerCase())) {
            card.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            card.style.outline = "3px solid #7800ed";

            setTimeout(() => {
                card.style.outline = "none";
            }, 2000);

            found = true;
        }
    });

    if (!found) {
        alert("Service not found. Please try another service.");
    }
}

// SELECT SERVICE

function selectService(service) {

    document.getElementById("service").value = service;

    openModal("request");
}

// OPEN MODAL

function openModal(type) {

    const modal = document.getElementById("modal");
    const title = document.getElementById("modalTitle");

    const form = document.getElementById("mainForm");

    form.reset();

    document.getElementById("formMessage").innerText = "";

    if (type === "login") {
        title.innerText = "Welcome Back!";
    }

    else if (type === "register") {
        title.innerText = "Join Turtle Connect";
    }

    else if (type === "provider") {
        title.innerText = "Become a Provider";
    }

    else {
        title.innerText = "Request a Service";
    }

    modal.style.display = "flex";
}

// CLOSE MODAL

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// CLOSE WHEN CLICK OUTSIDE

window.onclick = function(event) {

    const modal = document.getElementById("modal");

    if (event.target === modal) {
        closeModal();
    }
};

// DEMO FORM ONLY

document.getElementById("mainForm").addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("formMessage").innerText =
        "UI Demo only. Database connection is not configured yet.";

});
