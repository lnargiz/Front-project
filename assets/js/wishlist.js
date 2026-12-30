// Wishlist Elements

const wishlistBtn = document.querySelector("#wishlist-btn");

const wishlistCount = document.querySelector("#wishlist-count");

// Load Wishlist

function loadWishlist() {

    const savedWishlist = getStorageData("wishlist");

    const validProducts = savedWishlist.filter(function (id) {

        return Number.isInteger(id) && getProductById(id);

    });

    return [...new Set(validProducts)];

}

let wishlist = loadWishlist();

// Check Product In Wishlist

function isInWishlist(productId) {

    return wishlist.includes(productId);

}

// Update Wishlist Count

function updateWishlistCount() {

    wishlistCount.textContent = wishlist.length;

}

// Update Heart Buttons

function updateWishlistButtons() {

    const wishlistButtons = document.querySelectorAll(".product-wishlist");

    wishlistButtons.forEach(function (button) {

        const productId = Number(button.dataset.id);

        const heartIcon = button.querySelector("i");

        if (isInWishlist(productId)) {

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");

            button.setAttribute("aria-label", "Remove from wishlist");

            button.title = "Remove from wishlist";

            if (heartIcon) {

                heartIcon.classList.remove("fa-regular");

                heartIcon.classList.add("fa-solid");

            }

        } else {

            button.classList.remove("active");

            button.setAttribute("aria-pressed", "false");

            button.setAttribute("aria-label", "Add to wishlist");

            button.title = "Add to wishlist";

            if (heartIcon) {

                heartIcon.classList.remove("fa-solid");

                heartIcon.classList.add("fa-regular");

            }

        }

    });

}

// Save Wishlist

function saveWishlist() {

    const saved = saveStorageData("wishlist", wishlist);

    updateWishlistCount();

    updateWishlistButtons();

    if (activePanel === "wishlist") {

        renderWishlist();

    }

    return saved;

}

// Add Product To Wishlist

function addToWishlist(productId) {

    const product = getProductById(productId);

    if (!product || isInWishlist(productId)) {
        return;
    }

    wishlist.push(productId);

    const saved = saveWishlist();

    if (saved) {

        showNotification(`${product.name} added to wishlist.`);

    }

}

// Remove Product From Wishlist

function removeFromWishlist(productId) {

    const product = getProductById(productId);

    wishlist = wishlist.filter(function (id) {

        return id !== productId;

    });

    const saved = saveWishlist();

    if (saved && product) {

        showNotification(`${product.name} removed from wishlist.`);

    }

}

// Toggle Wishlist

function toggleWishlist(productId) {

    if (isInWishlist(productId)) {

        removeFromWishlist(productId);

    } else {

        addToWishlist(productId);

    }

}

// Render Wishlist

function renderWishlist() {

    panelItems.innerHTML = "";

    panelTotal.innerHTML = "";

    if (wishlist.length === 0) {

        panelItems.innerHTML = `

            <div class="empty-panel">

                <i class="fa-regular fa-heart"></i>

                <h3>Your wishlist is empty</h3>

                <p>Save your favorite Christmas products.</p>

            </div>

        `;

        return;

    }

    let wishlistHTML = "";

    wishlist.forEach(function (productId) {

        const product = getProductById(productId);

        if (!product) {
            return;
        }

        wishlistHTML += `

            <article class="panel-item">

                <!-- Product Image -->

                <a href="product-detail.html?id=${product.id}"
                   class="panel-item-image">

                    <img src="${product.image}"
                         alt="${product.name}">

                </a>

                <!-- Product Information -->

                <div class="panel-item-info">

                    <h3 class="panel-item-title">

                        <a href="product-detail.html?id=${product.id}">
                            ${product.name}
                        </a>

                    </h3>

                    <p class="panel-item-price">
                        $${product.price}
                    </p>

                    <!-- Add To Cart -->

                    <button type="button"
                            class="btn add-to-cart-btn wishlist-cart-btn"
                            data-id="${product.id}">

                        Add to Cart

                    </button>

                </div>

                <!-- Remove Button -->

                <button type="button"
                        class="panel-remove wishlist-remove"
                        data-id="${product.id}"
                        aria-label="Remove ${product.name}">

                    <i class="fa-solid fa-trash-can"></i>

                </button>

            </article>

        `;

    });

    panelItems.innerHTML = wishlistHTML;

}

// Open Wishlist

wishlistBtn.addEventListener("click", function () {

    openShoppingPanel("wishlist");

});

// Wishlist Heart Click Events

document.addEventListener("click", function (event) {

    const button = event.target.closest(".product-wishlist");

    if (!button) {
        return;
    }

    const productId = Number(button.dataset.id);

    toggleWishlist(productId);

});

// Remove Product From Wishlist Panel

panelItems.addEventListener("click", function (event) {

    const removeButton = event.target.closest(".wishlist-remove");

    if (!removeButton) {
        return;
    }

    const productId = Number(removeButton.dataset.id);

    removeFromWishlist(productId);

});

// Refresh Wishlist Data

function refreshWishlist() {

    wishlist = loadWishlist();

    updateWishlistCount();

    updateWishlistButtons();

    if (activePanel === "wishlist") {

        renderWishlist();

    }

}

// Synchronize Wishlist Between Browser Tabs

window.addEventListener("storage", function (event) {

    if (event.key === "wishlist" || event.key === null) {

        refreshWishlist();

    }

});

// Refresh Wishlist When Returning To Previous Page

window.addEventListener("pageshow", function (event) {

    if (event.persisted) {

        refreshWishlist();

    }

});

// Initial Wishlist Count

updateWishlistCount();

// Update Hearts After Page Content Is Loaded

document.addEventListener("DOMContentLoaded", function () {

    updateWishlistButtons();

});