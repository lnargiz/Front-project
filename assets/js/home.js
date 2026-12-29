// Reusable Slider Function

function setupSlider(slideSelector, dotSelector) {

    const slides = document.querySelectorAll(slideSelector);

    const dots = document.querySelectorAll(dotSelector);

    // Show Selected Slide

    function showSlide(index) {

        slides.forEach(function (slide) {

            slide.classList.remove("active");

        });

        dots.forEach(function (dot) {

            dot.classList.remove("active");
            dot.setAttribute("aria-pressed", "false");

        });

        slides[index].classList.add("active");

        dots[index].classList.add("active");

        dots[index].setAttribute("aria-pressed", "true");

    }

    // Slider Dot Events

    dots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {

            showSlide(index);

        });

    });

}

// Hero Slider

setupSlider(".hero-slide", ".slider-dot");

// Featured Products

const featuredProductsGrid = document.querySelector("#featured-products-grid");

const featuredProducts = getFeaturedProducts();

renderProducts(featuredProducts, featuredProductsGrid);

// Customer Reviews Slider

setupSlider(".review-item", ".review-dot");

// Newsletter Elements

const newsletterForm = document.querySelector("#newsletter-form");

const newsletterEmail = document.querySelector("#newsletter-email");

const newsletterMessage = document.querySelector("#newsletter-message");

// Show Newsletter Error

function showNewsletterError(message) {

    newsletterMessage.textContent = message;

    newsletterMessage.classList.remove("success");
    newsletterMessage.classList.add("error");

    newsletterEmail.classList.add("error");

    newsletterEmail.setAttribute("aria-invalid", "true");

    newsletterEmail.focus();

}

// Clear Newsletter Message

function clearNewsletterMessage() {

    newsletterMessage.textContent = "";

    newsletterMessage.classList.remove("error", "success");

    newsletterEmail.classList.remove("error");

    newsletterEmail.removeAttribute("aria-invalid");

}

// Newsletter Form Validation

newsletterForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = newsletterEmail.value.trim();

    clearNewsletterMessage();

    if (email === "") {

        showNewsletterError("Please enter your email address.");

        return;

    }

    if (!newsletterEmail.checkValidity()) {

        showNewsletterError("Please enter a valid email address.");

        return;

    }

    const domain = email.split("@")[1];

    if (!domain.includes(".") || domain.endsWith(".")) {

        showNewsletterError("Please enter a valid email address.");

        return;

    }

    newsletterMessage.textContent =
        "Email validated successfully. This is a demo form.";

    newsletterMessage.classList.add("success");

    newsletterForm.reset();

});

// Clear Message When Typing

newsletterEmail.addEventListener("input", function () {

    clearNewsletterMessage();

});