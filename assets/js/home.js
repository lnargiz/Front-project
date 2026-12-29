// Hero Slider

const heroSlides = document.querySelectorAll(".hero-slide");

const sliderDots = document.querySelectorAll(".slider-dot");

// Show Selected Slide

function showSlide(index) {

    heroSlides.forEach(function (slide) {
        slide.classList.remove("active");
    });

    sliderDots.forEach(function (dot) {
        dot.classList.remove("active");
        dot.setAttribute("aria-pressed", "false");
    });

    heroSlides[index].classList.add("active");

    sliderDots[index].classList.add("active");

    sliderDots[index].setAttribute("aria-pressed", "true");

}

// Slider Dot Events

sliderDots.forEach(function (dot, index) {

    dot.addEventListener("click", function () {
        showSlide(index);
    });

});

// Featured Products

const featuredProductsGrid = document.querySelector("#featured-products-grid");

const featuredProducts = getFeaturedProducts();

renderProducts(featuredProducts, featuredProductsGrid);