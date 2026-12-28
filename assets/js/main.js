const header = document.querySelector("header");

header.innerHTML = `
    <div class="container">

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

    </div>
`;