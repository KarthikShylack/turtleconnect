// ===================================
// TURTLECONNECT - MAIN JAVASCRIPT
// ===================================


// 1. SERVICE LIST

const services = [
    {
        name: "Electrical",
        icon: "⚡",
        description: "Safe and reliable electrical services"
    },
    {
        name: "Plumbing",
        icon: "🚰",
        description: "Professional plumbing solutions"
    },
    {
        name: "Painting",
        icon: "🎨",
        description: "Beautiful spaces and fresh looks"
    },
    {
        name: "Carpentry",
        icon: "🪚",
        description: "Quality woodwork and interiors"
    },
    {
        name: "Builders",
        icon: "🏗️",
        description: "Building and construction services"
    },
    {
        name: "UI/UX Design",
        icon: "💻",
        description: "Modern and user-friendly designs"
    },
    {
        name: "Graphic Design",
        icon: "🖌️",
        description: "Creative designs for your brand"
    },
    {
        name: "Other Services",
        icon: "🛠️",
        description: "Explore more professional services"
    }
];


// 2. DISPLAY SERVICES

const serviceGrid = document.getElementById("serviceGrid");

function displayServices(serviceList) {

    serviceGrid.innerHTML = serviceList.map((service) => {

        const index = services.indexOf(service) + 1;

        return `
            <div class="service-card">

                <span class="service-number">
                    ${String(index).padStart(2, "0")}
                </span>

                <div class="service-icon">
                    ${service.icon}
                </div>

                <h3>${service.name}</h3>

                <p>${service.description}</p>

                <button class="explore-btn"
                    onclick="selectService('${service.name}')">
                    Explore →
                </button>

            </div>
        `;

    }).join("");

}

displayServices(services);


// 3. SERVICE SEARCH

const searchInput = document.getElementById("serviceSearch");
const searchButton = document.getElementById("searchBtn");

function searchServices() {

    const searchValue = searchInput.value.trim().toLowerCase();

    if (!searchValue) {
        displayServices(services);
        document.getElementById("services").scrollIntoView({
            behavior: "smooth"
        });
        return;
    }

    const filteredServices = services.filter(service =>
        service.name.toLowerCase().includes(searchValue) ||
        service.description.toLowerCase().includes(searchValue)
    );

    displayServices(filteredServices);

    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });

}

searchButton.addEventListener("click", searchServices);

searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchServices();
    }
});


// 4. SELECT SERVICE

function selectService(serviceName) {

    alert(
        "You selected " + serviceName +
        ". Service connection will be available soon!"
    );

}


// 5. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// Close mobile menu after clicking a link

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });

});


// 6. HEADER SCROLL EFFECT

window.addEventListener("scroll", function() {

    const header = document.querySelector(".header");

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


// 7. SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".service-card, .step-card, .about-content, .provider-content"
).forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});


// 8. CURRENT YEAR

document.querySelector(".copyright").innerHTML =
    `© ${new Date().getFullYear()} TurtleConnect. All rights reserved.`;


// ===================================
// END OF TURTLECONNECT JAVASCRIPT
// ===================================
