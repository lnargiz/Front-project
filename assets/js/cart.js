// Connect Shopping Panel CSS

const shoppingPanelCSS = document.createElement("link");

shoppingPanelCSS.rel = "stylesheet";

shoppingPanelCSS.href = "assets/css/shopping-panel.css";

document.head.appendChild(shoppingPanelCSS);

// Create Shopping Panel

document.body.insertAdjacentHTML("beforeend", `

    <dialog class="shopping-panel"
            id="shopping-panel"
            aria-labelledby="panel-title">

        <div class="panel-content">

            <!-- Panel Header -->

            <div class="panel-header">

                <h2 id="panel-title">Shopping Cart</h2>

                <button type="button"
                        class="panel-close"
                        id="panel-close"
                        aria-label="Close panel">

                    <i class="fa-solid fa-xmark"></i>

                </button>

            </div>

            <!-- Panel Products -->

            <div class="panel-items" id="panel-items">

            </div>

            <!-- Panel Footer -->

            <div class="panel-footer">

                <p class="panel-message"
                   id="panel-message"
                   role="status"></p>

                <div class="panel-total" id="panel-total"></div>

                <a href="shop.html"
                   class="btn continue-shopping-btn">

                    Continue Shopping

                </a>

            </div>

        </div>

    </dialog>

    <div class="shop-notification"
         id="shop-notification"
         role="status"></div>

`);

// Panel Elements

const shoppingPanel = document.querySelector("#shopping-panel");

const panelTitle = document.querySelector("#panel-title");

const panelItems = document.querySelector("#panel-items");

const panelTotal = document.querySelector("#panel-total");

const panelCloseBtn = document.querySelector("#panel-close");

const panelMessage = document.querySelector("#panel-message");

const shopNotification = document.querySelector("#shop-notification");

// Cart Elements

const cartBtn = document.querySelector("#cart-btn");

const cartCount = document.querySelector("#cart-count");

// Panel Settings

let activePanel = "";

let notificationTimer;

// Get Data From Local Storage

function getStorageData(key) {

    try {

        const data = JSON.parse(localStorage.getItem(key));

        if (Array.isArray(data)) {
            return data;
        }

        return [];

    } catch (error) {

        return [];

    }

}

// Save Data To Local Storage

function saveStorageData(key, data) {

    try {

        localStorage.setItem(key, JSON.stringify(data));

        return true;

    } catch (error) {

        showNotification("Unable to save changes in browser storage.");

        return false;

    }

}

// Show Notification

function showNotification(message) {

    clearTimeout(notificationTimer);

    shopNotification.textContent = "";

    panelMessage.textContent = "";

    if (shoppingPanel.open) {

        panelMessage.textContent = message;

    } else {

        shopNotification.textContent = message;

    }

    notificationTimer = setTimeout(function () {

        shopNotification.textContent = "";

        panelMessage.textContent = "";

    }, 2500);

}

// Open Shopping Panel

function openShoppingPanel(type) {

    closeMenu();

    closeSearch();

    activePanel = type;

    panelMessage.textContent = "";

    shopNotification.textContent = "";

    if (type === "cart") {

        panelTitle.textContent = "Shopping Cart";

        renderCart();

    } else if (type === "wishlist") {

        panelTitle.textContent = "My Wishlist";

        renderWishlist();

    }

    if (!shoppingPanel.open) {

        shoppingPanel.showModal();

    }

    panelItems.scrollTop = 0;

    document.body.classList.add("panel-open");

    panelCloseBtn.focus();

}

// Close Shopping Panel

function closeShoppingPanel() {

    shoppingPanel.close();

}

// Panel Close Events

panelCloseBtn.addEventListener("click", function () {

    closeShoppingPanel();

});

shoppingPanel.addEventListener("close", function () {

    document.body.classList.remove("panel-open");

    activePanel = "";

    panelMessage.textContent = "";

});

// Close Panel When Clicking Outside

shoppingPanel.addEventListener("click", function (event) {

    if (event.target === shoppingPanel) {

        closeShoppingPanel();

    }

});

// Load Cart

function loadCart() {

    const savedCart = getStorageData("cart");

    return savedCart.filter(function (item) {

        return item &&
               Number.isInteger(item.id) &&
               getProductById(item.id) &&
               Number.isInteger(item.quantity) &&
               item.quantity >= 1 &&
               item.quantity <= 99;

    });

}

let cart = loadCart();

// Update Cart Count

function updateCartCount() {

    let totalQuantity = 0;

    cart.forEach(function (item) {

        totalQuantity += item.quantity;

    });

    cartCount.textContent = totalQuantity;

}

// Save Cart

function saveCart() {

    const saved = saveStorageData("cart", cart);

    updateCartCount();

    if (activePanel === "cart") {

        renderCart();

    }

    return saved;

}

// Add Product To Cart

function addToCart(productId, quantity = 1) {

    const product = getProductById(productId);

    if (!product) {
        return false;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
        return false;
    }

    const existingProduct = cart.find(function (item) {

        return item.id === product.id;

    });

    let totalQuantity = quantity;

    if (existingProduct) {

        totalQuantity += existingProduct.quantity;

    }

    if (totalQuantity > 99) {

        showNotification("Maximum quantity is 99 per product.");

        return false;

    }

    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        cart.push({

            id: product.id,

            quantity: quantity

        });

    }

    const saved = saveCart();

    if (saved) {

        showNotification(`${product.name} added to cart.`);

    }

    return true;

}

// Remove Product From Cart

function removeFromCart(productId) {

    const product = getProductById(productId);

    cart = cart.filter(function (item) {

        return item.id !== productId;

    });

    const saved = saveCart();

    if (saved && product) {

        showNotification(`${product.name} removed from cart.`);

    }

}

// Increase Cart Quantity

function increaseCartQuantity(productId) {

    const cartItem = cart.find(function (item) {

        return item.id === productId;

    });

    if (cartItem && cartItem.quantity < 99) {

        cartItem.quantity++;

        saveCart();

    }

}

// Decrease Cart Quantity

function decreaseCartQuantity(productId) {

    const cartItem = cart.find(function (item) {

        return item.id === productId;

    });

    if (cartItem && cartItem.quantity > 1) {

        cartItem.quantity--;

        saveCart();

    }

}

// Calculate Cart Total

function calculateCartTotal() {

    let totalPrice = 0;

    cart.forEach(function (item) {

        const product = getProductById(item.id);

        if (product) {

            totalPrice += product.price * item.quantity;

        }

    });

    return totalPrice;

}

// Render Cart

function renderCart() {

    panelItems.innerHTML = "";

    panelTotal.innerHTML = "";

    if (cart.length === 0) {

        panelItems.innerHTML = `

            <div class="empty-panel">

                <i class="fa-solid fa-cart-shopping"></i>

                <h3>Your cart is empty</h3>

                <p>Add some products to your cart.</p>

            </div>

        `;

        return;

    }

    let cartHTML = "";

    cart.forEach(function (item) {

        const product = getProductById(item.id);

        if (!product) {
            return;
        }

        const subtotal = product.price * item.quantity;

        cartHTML += `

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

                    <!-- Quantity -->

                    <div class="cart-quantity">

                        <button type="button"
                                class="cart-decrease"
                                data-id="${product.id}"
                                aria-label="Decrease quantity"
                                ${item.quantity === 1 ? "disabled" : ""}>

                            <i class="fa-solid fa-minus"></i>

                        </button>

                        <span>${item.quantity}</span>

                        <button type="button"
                                class="cart-increase"
                                data-id="${product.id}"
                                aria-label="Increase quantity"
                                ${item.quantity === 99 ? "disabled" : ""}>

                            <i class="fa-solid fa-plus"></i>

                        </button>

                    </div>

                    <p class="panel-item-subtotal">
                        Subtotal: $${subtotal.toFixed(2)}
                    </p>

                </div>

                <!-- Remove Button -->

                <button type="button"
                        class="panel-remove cart-remove"
                        data-id="${product.id}"
                        aria-label="Remove ${product.name}">

                    <i class="fa-solid fa-trash-can"></i>

                </button>

            </article>

        `;

    });

    panelItems.innerHTML = cartHTML;

    const totalPrice = calculateCartTotal();

    panelTotal.innerHTML = `

        <span>Total:</span>

        <span class="panel-total-price">
            $${totalPrice.toFixed(2)}
        </span>

    `;

}

// Open Cart

cartBtn.addEventListener("click", function () {

    openShoppingPanel("cart");

});

// Add To Cart Events

document.addEventListener("click", function (event) {

    const addButton = event.target.closest(".add-to-cart-btn");

    if (!addButton) {
        return;
    }

    const productId = Number(addButton.dataset.id);

    const selectedQuantity = Number(addButton.dataset.quantity || 1);

    addToCart(productId, selectedQuantity);

});

// Cart Panel Events

panelItems.addEventListener("click", function (event) {

    const increaseButton = event.target.closest(".cart-increase");

    const decreaseButton = event.target.closest(".cart-decrease");

    const removeButton = event.target.closest(".cart-remove");

    if (increaseButton) {

        const productId = Number(increaseButton.dataset.id);

        increaseCartQuantity(productId);

    }

    if (decreaseButton) {

        const productId = Number(decreaseButton.dataset.id);

        decreaseCartQuantity(productId);

    }

    if (removeButton) {

        const productId = Number(removeButton.dataset.id);

        removeFromCart(productId);

    }

});

// Refresh Cart Data

function refreshCart() {

    cart = loadCart();

    updateCartCount();

    if (activePanel === "cart") {

        renderCart();

    }

}

// Synchronize Cart Between Browser Tabs

window.addEventListener("storage", function (event) {

    if (event.key === "cart" || event.key === null) {

        refreshCart();

    }

});

// Refresh Cart When Returning To Previous Page

window.addEventListener("pageshow", function (event) {

    if (event.persisted) {

        refreshCart();

    }

});

// Initial Cart Count

updateCartCount();