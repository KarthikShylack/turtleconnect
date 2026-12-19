/* =================================
   TURTLE CONNECT
   SERVICES & SEARCH SYSTEM
================================= */

const services = [

    {
        name: "Electrical",
        icon: "⚡",
        color: "#2878D0",
        description: "Electrical installation, repairs and maintenance."
    },

    {
        name: "Plumbing",
        icon: "🚰",
        color: "#00A6D6",
        description: "Plumbing installation, repairs and maintenance."
    },

    {
        name: "Painting",
        icon: "🎨",
        color: "#20A45A",
        description: "Professional painting and finishing services."
    },

    {
        name: "Carpentry",
        icon: "🪚",
        color: "#B77A42",
        description: "Furniture, woodwork and carpentry services."
    },

    {
        name: "Builders",
        icon: "🏗️",
        color: "#E65343",
        description: "Construction and building-related services."
    },

    {
        name: "UI/UX Design",
        icon: "✏️",
        color: "#9B6BE8",
        description: "User interface and experience design."
    },

    {
        name: "Graphic Design",
        icon: "🖌️",
        color: "#E45AA8",
        description: "Creative graphic and visual design."
    },

    {
        name: "Other Services",
        icon: "✦",
        color: "#F39A32",
        description: "Explore other professional services."
    }

];


/* =================================
   DISPLAY SERVICES
================================= */

const serviceGrid = document.getElementById("serviceGrid");

const searchInput = document.getElementById("serviceSearch");

const searchButton = document.getElementById("searchButton");

const noResults = document.getElementById("noResults");


function displayServices(serviceList) {

    serviceGrid.innerHTML = "";

    if (serviceList.length === 0) {

        noResults.hidden = false;

        return;

    }

    noResults.hidden = true;


    serviceList.forEach((service, index) => {

        const card = document.createElement("div");

        card.className = "service-card";

        card.innerHTML = `

            <div class="service-icon"
                 style="--service-color: ${service.color}">

                ${service.icon}

            </div>

            <span class="service-number">
                ${(index + 1).toString().padStart(2, "0")}
            </span>

            <h3>${service.name}</h3>

            <p>${service.description}</p>

            <a href="mailto:karthikshylack@outlook.com?subject=${encodeURIComponent("Service Enquiry: " + service.name)}">

                Explore Service →

            </a>

        `;

        serviceGrid.appendChild(card);

    });

}


/* =================================
   SEARCH SERVICES
================================= */

function searchServices() {

    const searchValue = searchInput.value
        .trim()
        .toLowerCase();

    const filteredServices = services.filter(service => {

        return (
            service.name.toLowerCase().includes(searchValue) ||
            service.description.toLowerCase().includes(searchValue)
        );

    });

    displayServices(filteredServices);

    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });

}


/* SEARCH BUTTON */

searchButton.addEventListener("click", searchServices);


/* ENTER KEY */

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        searchServices();

    }

});


/* =================================
   INITIALIZE WEBSITE
================================= */

displayServices(services);


/* =================================
   FOOTER YEAR
================================= */

const footerText = document.querySelector(".footer-bottom p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} Turtle Connect. All rights reserved.`;

}
