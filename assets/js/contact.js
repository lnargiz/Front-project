// Contact Form Elements

const contactForm = document.querySelector("#contact-form");

const contactName = document.querySelector("#contact-name");

const contactEmail = document.querySelector("#contact-email");

const contactMessage = document.querySelector("#contact-message");

const contactStatus = document.querySelector("#contact-status");

// Error Elements

const nameError = document.querySelector("#name-error");

const emailError = document.querySelector("#email-error");

const messageError = document.querySelector("#message-error");

// Show Error

function showError(input, errorElement, message) {

    input.classList.add("error");

    input.setAttribute("aria-invalid", "true");

    errorElement.textContent = message;

}

// Clear Error

function clearError(input, errorElement) {

    input.classList.remove("error");

    input.removeAttribute("aria-invalid");

    errorElement.textContent = "";

}

// Validate Name

function validateName() {

    const name = contactName.value.trim();

    clearError(contactName, nameError);

    if (name === "") {

        showError(
            contactName,
            nameError,
            "Please enter your name."
        );

        return false;

    }

    return true;

}

// Validate Email

function validateEmail() {

    const email = contactEmail.value.trim();

    clearError(contactEmail, emailError);

    if (email === "") {

        showError(
            contactEmail,
            emailError,
            "Please enter your email address."
        );

        return false;

    }

    if (!contactEmail.checkValidity()) {

        showError(
            contactEmail,
            emailError,
            "Please enter a valid email address."
        );

        return false;

    }

    const domain = email.split("@")[1];

    if (!domain.includes(".") || domain.endsWith(".")) {

        showError(
            contactEmail,
            emailError,
            "Please enter a valid email address."
        );

        return false;

    }

    return true;

}

// Validate Message

function validateMessage() {

    const message = contactMessage.value.trim();

    clearError(contactMessage, messageError);

    if (message === "") {

        showError(
            contactMessage,
            messageError,
            "Please enter your message."
        );

        return false;

    }

    return true;

}

// Contact Form Submit

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    contactStatus.textContent = "";

    const isNameValid = validateName();

    const isEmailValid = validateEmail();

    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isMessageValid) {

        const firstError = contactForm.querySelector(".error");

        if (firstError) {
            firstError.focus();
        }

        return;

    }

    const name = contactName.value.trim();

    const email = contactEmail.value.trim();

    const message = contactMessage.value.trim();

    const subject = encodeURIComponent("Christmas Shop Contact");

    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    contactStatus.textContent =
        "Please complete and send your message in your email application.";

    window.location.href =
        `mailto:christ@email.com?subject=${subject}&body=${body}`;

});

// Clear Name Error

contactName.addEventListener("input", function () {

    clearError(contactName, nameError);

    contactStatus.textContent = "";

});

// Clear Email Error

contactEmail.addEventListener("input", function () {

    clearError(contactEmail, emailError);

    contactStatus.textContent = "";

});

// Clear Message Error

contactMessage.addEventListener("input", function () {

    clearError(contactMessage, messageError);

    contactStatus.textContent = "";

});