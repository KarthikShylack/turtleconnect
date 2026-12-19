// TURTLE CONNECT - SERVICES

const services = [
    {
        name: "Electrical",
        icon: "⚡",
        description: "Electrical installation, repair and maintenance."
    },
    {
        name: "Plumbing",
        icon: "🚰",
        description: "Plumbing installation and repair services."
    },
    {
        name: "Painting",
        icon: "🎨",
        description: "Professional painting and finishing services."
    },
    {
        name: "Carpentry",
        icon: "🪚",
        description: "Furniture, woodwork and carpentry services."
    },
    {
        name: "Builders",
        icon: "🏗️",
        description: "Construction and building-related services."
    },
    {
        name: "UI/UX Design",
        icon: "💻",
        description: "Website and application design services."
    },
    {
        name: "Graphic Design",
        icon: "🖌️",
        description: "Creative graphic and visual design services."
    },
    {
        name: "Other Services",
        icon: "✦",
        description: "Find other services for your requirements."
    }
];


// DISPLAY SERVICES

const serviceGrid = document.getElementById("serviceGrid");

function displayServices() {

    serviceGrid.innerHTML = "";

    services.forEach((service, index) => {

        const card = document.createElement("div");

        card.className = "service-card";

        card.innerHTML = `

            <div class="service-icon">
                ${service.icon}
            </div>

            <span class="service-number">
                0${index + 1}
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


// INITIALIZE WEBSITE

document.addEventListener("DOMContentLoaded", () => {

    displayServices();

});


// FOOTER YEAR

const footerYear = document.querySelector(".footer-bottom p");

if (footerYear) {
    footerYear.textContent =
        `© ${new Date().getFullYear()} Turtle Connect. All rights reserved.`;
}
