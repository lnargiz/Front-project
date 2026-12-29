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