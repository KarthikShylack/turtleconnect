// ========================================
// TURTLE CONNECT - MAIN JAVASCRIPT
// ========================================


// CATEGORY ID MAPPING

const categoryIDs = {
    "ELECTRICAL": 1,
    "PLUMBING": 2,
    "PAINTING": 3,
    "CARPENTING": 4,
    "BUILDERS": 5,
    "UI UX DESIGN": 6,
    "GRAPHIC DESIGN": 7,
    "OTHER SERVICES": 8
};


// ========================================
// ELEMENTS
// ========================================

const authModal = document.getElementById("authModal");

const roleSelection = document.getElementById("roleSelection");

const customerForm = document.getElementById("customerForm");

const providerForm = document.getElementById("providerForm");

const loginForm = document.getElementById("loginForm");

const authMessage = document.getElementById("authMessage");


// ========================================
// MODAL FUNCTIONS
// ========================================

function openModal() {
    authModal.style.display = "flex";
    showRoles();
}

function closeModal() {
    authModal.style.display = "none";
    clearMessage();
}

function showRoles() {
    roleSelection.style.display = "block";
    customerForm.style.display = "none";
    providerForm.style.display = "none";
    loginForm.style.display = "none";

    clearMessage();
}

function showCustomerForm() {
    roleSelection.style.display = "none";
    customerForm.style.display = "flex";
    providerForm.style.display = "none";
    loginForm.style.display = "none";

    clearMessage();
}

function showProviderForm() {
    roleSelection.style.display = "none";
    customerForm.style.display = "none";
    providerForm.style.display = "flex";
    loginForm.style.display = "none";

    clearMessage();
}

function showLoginForm() {
    roleSelection.style.display = "none";
    customerForm.style.display = "none";
    providerForm.style.display = "none";
    loginForm.style.display = "flex";

    clearMessage();
}

function clearMessage() {
    if (authMessage) {
        authMessage.textContent = "";
        authMessage.style.color = "";
    }
}

function showMessage(message, type = "error") {
    authMessage.textContent = message;

    authMessage.style.color =
        type === "success" ? "#16803c" : "#d93025";
}


// ========================================
// MODAL BUTTON EVENTS
// ========================================

document.getElementById("openRegister")
    .addEventListener("click", openModal);

document.getElementById("openLogin")
    .addEventListener("click", function () {
        openModal();
        showLoginForm();
    });

document.getElementById("closeModal")
    .addEventListener("click", closeModal);

document.getElementById("customerRegister")
    .addEventListener("click", showCustomerForm);

document.getElementById("providerRegister")
    .addEventListener("click", showProviderForm);

document.getElementById("backToRoles")
    .addEventListener("click", showRoles);

document.getElementById("backToRolesProvider")
    .addEventListener("click", showRoles);

document.getElementById("switchToLogin")
    .addEventListener("click", showLoginForm);

document.getElementById("backToRegister")
    .addEventListener("click", showRoles);


// CTA BUTTONS

document.getElementById("findProfessional")
    .addEventListener("click", function () {
        openModal();
        showCustomerForm();
    });

document.getElementById("joinProvider")
    .addEventListener("click", function () {
        openModal();
        showProviderForm();
    });


// Close modal when clicking outside

authModal.addEventListener("click", function (event) {
    if (event.target === authModal) {
        closeModal();
    }
});


// ========================================
// CUSTOMER REGISTRATION
// ========================================

customerForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    clearMessage();

    const name = document.getElementById("customerName").value.trim();

    const email = document.getElementById("customerEmail").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const password = document.getElementById("customerPassword").value;

    const confirmPassword = document.getElementById("customerConfirmPassword").value;

    if (password.length < 6) {
        showMessage("Password must contain at least 6 characters.");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Passwords do not match.");
        return;
    }

    const button = customerForm.querySelector(".submit-button");

    button.disabled = true;
    button.textContent = "Creating Account...";

    try {

        const { data, error } = await supabaseClient.auth.signUp({

            email: email,

            password: password,

            options: {
                emailRedirectTo: window.location.origin,

                data: {
                    full_name: name,
                    phone: phone,
                    user_type: "customer"
                }
            }

        });

        if (error) {
            throw error;
        }

        showMessage(
            "Registration successful! Please check your email and verify your account.",
            "success"
        );

        customerForm.reset();

    } catch (error) {

        showMessage(error.message);

    } finally {

        button.disabled = false;
        button.textContent = "Create Account";

    }

});


// ========================================
// SERVICE PROVIDER REGISTRATION
// ========================================

providerForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    clearMessage();

    const name = document.getElementById("providerName").value.trim();

    const businessName = document.getElementById("businessName").value.trim();

    const email = document.getElementById("providerEmail").value.trim();

    const phone = document.getElementById("providerPhone").value.trim();

    const category = document.getElementById("providerCategory").value;

    const city = document.getElementById("providerCity").value.trim();

    const description = document.getElementById("providerDescription").value.trim();

    const experience = document.getElementById("providerExperience").value;

    const password = document.getElementById("providerPassword").value;

    const confirmPassword = document.getElementById("providerConfirmPassword").value;

    if (password.length < 6) {
        showMessage("Password must contain at least 6 characters.");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Passwords do not match.");
        return;
    }

    if (!categoryIDs[category]) {
        showMessage("Please select a valid service category.");
        return;
    }

    const button = providerForm.querySelector(".submit-button");

    button.disabled = true;
    button.textContent = "Creating Account...";

    try {

        const { data, error } = await supabaseClient.auth.signUp({

            email: email,

            password: password,

            options: {
                emailRedirectTo: window.location.origin,

                data: {
                    full_name: name,
                    phone: phone,
                    user_type: "provider",

                    business_name: businessName,
                    category_id: categoryIDs[category],
                    description: description,
                    city: city,
                    experience: parseInt(experience, 10)
                }
            }

        });

        if (error) {
            throw error;
        }

        showMessage(
            "Provider registration successful! Please verify your email to activate your account.",
            "success"
        );

        providerForm.reset();

    } catch (error) {

        showMessage(error.message);

    } finally {

        button.disabled = false;
        button.textContent = "Create Provider Account";

    }

});


// ========================================
// LOGIN
// ========================================

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    clearMessage();

    const email = document.getElementById("loginEmail").value.trim();

    const password = document.getElementById("loginPassword").value;

    const button = loginForm.querySelector(".submit-button");

    button.disabled = true;
    button.textContent = "Logging in...";

    try {

        const { data, error } =
            await supabaseClient.auth.signInWithPassword({

                email: email,
                password: password

            });

        if (error) {
            throw error;
        }

        showMessage(
            "Login successful! Welcome to Turtle Connect.",
            "success"
        );

        loginForm.reset();

    } catch (error) {

        showMessage(error.message);

    } finally {

        button.disabled = false;
        button.textContent = "Login";

    }

});


// ========================================
// SERVICE SEARCH
// ========================================

const searchInput = document.getElementById("serviceSearch");

const searchButton = document.getElementById("searchButton");

function searchServices() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const serviceCards = document.querySelectorAll(".service-card");

    serviceCards.forEach(function (card) {

        const serviceName = card.textContent.toLowerCase();

        if (serviceName.includes(searchValue)) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }

    });

}

searchButton.addEventListener("click", searchServices);

searchInput.addEventListener("input", searchServices);


// ========================================
// END OF TURTLE CONNECT JAVASCRIPT
// ========================================
