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

                <button type="button" id="wishlist-btn">
                    <i class="fa-regular fa-heart"></i>
                    <span>Wishlist</span>
                    <sup id="wishlist-count">0</sup>
                </button>

                <button type="button" id="cart-btn">
                    <i class="fa-solid fa-cart-shopping"></i>
                    <span>Cart</span>
                    <sup id="cart-count">0</sup>
                </button>

            </div>

        </div>

        <!-- Header Bottom -->

        <div class="header-bottom">

            <nav class="navbar">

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

// Search

const searchBtn = document.querySelector("#search-btn");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const headerSearch = document.querySelector(".header-search");

function closeSearch() {
    searchForm.classList.remove("open");
    searchBtn.setAttribute("aria-expanded", "false");
}

searchBtn.addEventListener("click", function () {

    searchForm.classList.toggle("open");

    if (searchForm.classList.contains("open")) {
        searchBtn.setAttribute("aria-expanded", "true");
        searchInput.focus();
    } else {
        searchBtn.setAttribute("aria-expanded", "false");
    }

});

// Close search when clicking outside

document.addEventListener("click", function (event) {

    if (!headerSearch.contains(event.target)) {
        closeSearch();
    }

});

// Close search with Escape

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && searchForm.classList.contains("open")) {
        closeSearch();
        searchBtn.focus();
    }

});