// Header

const header = document.querySelector("header");

header.innerHTML = `
    <div class="container">

        <!-- Header Top -->

        <div class="header-top">

            <div class="header-social">

                <a href="https://www.facebook.com" target="_blank"
                   rel="noopener noreferrer" aria-label="Facebook">
                    <i class="fa-brands fa-facebook-f"></i>
                </a>

                <a href="https://twitter.com" target="_blank"
                   rel="noopener noreferrer" aria-label="Twitter">
                    <i class="fa-brands fa-twitter"></i>
                </a>

                <a href="https://www.linkedin.com" target="_blank"
                   rel="noopener noreferrer" aria-label="LinkedIn">
                    <i class="fa-brands fa-linkedin-in"></i>
                </a>

                <a href="https://www.instagram.com" target="_blank"
                   rel="noopener noreferrer" aria-label="Instagram">
                    <i class="fa-brands fa-instagram"></i>
                </a>

                <a href="https://www.pinterest.com" target="_blank"
                   rel="noopener noreferrer" aria-label="Pinterest">
                    <i class="fa-brands fa-pinterest-p"></i>
                </a>

            </div>

            <div class="header-logo">

                <a href="index.html">
                    <img src="assets/images/logo/logo.png" alt="Christ Logo">
                </a>

            </div>

            <div class="header-actions">

                <button type="button" id="wishlist-btn" aria-label="Wishlist">
                    <i class="fa-regular fa-heart"></i>
                    <span>Wishlist</span>
                    <sup id="wishlist-count">0</sup>
                </button>

                <button type="button" id="cart-btn" aria-label="Cart">
                    <i class="fa-solid fa-cart-shopping"></i>
                    <span>Cart</span>
                    <sup id="cart-count">0</sup>
                </button>

            </div>

        </div>

        <!-- Header Bottom -->

        <div class="header-bottom">

            <button type="button" class="menu-btn" id="menu-btn"
                    aria-label="Toggle menu"
                    aria-expanded="false"
                    aria-controls="navbar">

                <i class="fa-solid fa-bars"></i>
                <span>Menu</span>

            </button>

            <nav class="navbar" id="navbar">

                <ul class="nav-list">

                    <li>
                        <a href="index.html" class="nav-link">Home</a>
                    </li>

                    <li>
                        <a href="shop.html" class="nav-link">Shop</a>
                    </li>

                    <li>
                        <a href="product-detail.html" class="nav-link">
                            Product Details
                        </a>
                    </li>

                    <li>
                        <a href="index.html#blog" class="nav-link">Blog</a>
                    </li>

                    <li>
                        <a href="contact.html" class="nav-link">Contact</a>
                    </li>

                </ul>

            </nav>

            <div class="header-search">

                <button type="button" id="search-btn"
                        aria-label="Search"
                        aria-expanded="false"
                        aria-controls="search-form">

                    <i class="fa-solid fa-magnifying-glass"></i>

                </button>

                <form class="search-form" id="search-form"
                      action="shop.html" method="get">

                    <input type="search"
                           id="search-input"
                           name="q"
                           placeholder="Search..."
                           aria-label="Search products"
                           required>

                    <button type="submit" aria-label="Submit search">
                        <i class="fa-solid fa-magnifying-glass"></i>
                    </button>

                </form>

            </div>

        </div>

    </div>
`;

// Active Navigation Link

const navLinks = document.querySelectorAll(".nav-link");

function setActiveLink() {

    let currentPage = window.location.pathname.split("/").pop();

    if (currentPage === "") {
        currentPage = "index.html";
    }

    if (currentPage === "index.html" && window.location.hash === "#blog") {
        currentPage = "index.html#blog";
    }

    navLinks.forEach(function (link) {

        link.classList.remove("active");
        link.removeAttribute("aria-current");

        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }

    });

}

setActiveLink();

window.addEventListener("hashchange", setActiveLink);

// Search Elements

const searchBtn = document.querySelector("#search-btn");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const headerSearch = document.querySelector(".header-search");

// Mobile Menu Elements

const menuBtn = document.querySelector("#menu-btn");
const menuIcon = document.querySelector("#menu-btn i");
const navbar = document.querySelector("#navbar");

// Close Search

function closeSearch() {

    searchForm.classList.remove("open");
    searchBtn.setAttribute("aria-expanded", "false");

}

// Close Mobile Menu

function closeMenu() {

    navbar.classList.remove("open");
    menuIcon.classList.remove("fa-xmark");
    menuIcon.classList.add("fa-bars");
    menuBtn.setAttribute("aria-expanded", "false");

}

// Search Toggle

searchBtn.addEventListener("click", function () {

    closeMenu();

    searchForm.classList.toggle("open");

    if (searchForm.classList.contains("open")) {

        searchBtn.setAttribute("aria-expanded", "true");
        searchInput.focus();

    } else {

        searchBtn.setAttribute("aria-expanded", "false");

    }

});

// Mobile Menu Toggle

menuBtn.addEventListener("click", function () {

    closeSearch();

    if (navbar.classList.contains("open")) {

        closeMenu();

    } else {

        navbar.classList.add("open");
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-xmark");
        menuBtn.setAttribute("aria-expanded", "true");

    }

});

// Close Menu When Clicking Navigation Links

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        closeMenu();
        closeSearch();

    });

});

// Close Search And Menu When Clicking Outside

document.addEventListener("click", function (event) {

    if (!headerSearch.contains(event.target)) {
        closeSearch();
    }

    if (!navbar.contains(event.target) && !menuBtn.contains(event.target)) {
        closeMenu();
    }

});

// Close Search And Menu With Escape

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        if (searchForm.classList.contains("open")) {
            closeSearch();
            searchBtn.focus();
        }

        if (navbar.classList.contains("open")) {
            closeMenu();
            menuBtn.focus();
        }

    }

});

// Close Mobile Menu On Desktop

window.addEventListener("resize", function () {

    if (window.innerWidth >= 768) {
        closeMenu();
    }

});

// Footer

const footer = document.querySelector("footer");

const currentYear = new Date().getFullYear();

footer.innerHTML = `
    <div class="container">

        <!-- Footer Top -->

        <div class="footer-top">

            <!-- Footer About -->

            <div class="footer-about">

                <a href="index.html" class="footer-logo">

                    <img src="assets/images/logo/footer-logo.png"
                         alt="Christ Logo"
                         width="113"
                         height="60">

                </a>

                <p class="footer-description">
                    Discover beautiful Christmas decorations,
                    thoughtful gifts and festive accessories.
                    Bring the Christmas spirit into your home
                    and create unforgettable holiday memories.
                </p>

            </div>

            <!-- Information -->

            <div class="footer-information">

                <h3 class="footer-title">Information</h3>

                <ul class="footer-links">

                    <li>
                        <a href="index.html">Home</a>
                    </li>

                    <li>
                        <a href="shop.html">Shop</a>
                    </li>

                    <li>
                        <a href="index.html#reviews">Customer Reviews</a>
                    </li>

                    <li>
                        <a href="index.html#newsletter">Newsletter</a>
                    </li>

                    <li>
                        <a href="index.html#blog">Christmas Blog</a>
                    </li>

                    <li>
                        <a href="contact.html">Contact Us</a>
                    </li>

                </ul>

            </div>

            <!-- Categories -->

            <div class="footer-categories">

                <h3 class="footer-title">Categories</h3>

                <ul class="footer-links">

                    <li>
                        <a href="shop.html?category=Candles">
                            Candles
                        </a>
                    </li>

                    <li>
                        <a href="shop.html?category=Christmas%20Trees">
                            Christmas Trees
                        </a>
                    </li>

                    <li>
                        <a href="shop.html?category=Decorations">
                            Decorations
                        </a>
                    </li>

                    <li>
                        <a href="shop.html?category=Accessories">
                            Accessories
                        </a>
                    </li>

                </ul>

            </div>

            <!-- Contact Information -->

            <div class="footer-contact">

                <h3 class="footer-title">Contact Us</h3>

                <address>

                    <p>
                        <strong>Address:</strong>
                        House 09, Road 3, Dhaka
                    </p>

                    <p>
                        <strong>Phone:</strong>
                        <a href="tel:+9985478565">
                            +99 854 785 65
                        </a>
                    </p>

                    <p>
                        <strong>Email:</strong>
                        <a href="mailto:christ@email.com">
                            christ@email.com
                        </a>
                    </p>

                </address>

            </div>

        </div>

        <!-- Footer Bottom -->

        <div class="footer-bottom">

            <p>
                &copy; ${currentYear} Christ.
                Designed by
                <a href="https://hastech.company/"
                   target="_blank"
                   rel="noopener noreferrer">
                    HasTech
                </a>
            </p>

        </div>

    </div>
`;