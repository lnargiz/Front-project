// Get Product Id From URL

const productParams = new URLSearchParams(window.location.search);

const productId = productParams.get("id") ?? "1";

const selectedProduct = getProductById(productId);

// Main Elements

const productDetailSection = document.querySelector("#product-detail-section");

const productNotFound = document.querySelector("#product-not-found");

const relatedProductsSection = document.querySelector("#related-products");

const relatedProductsGrid = document.querySelector("#related-products-grid");

// Product Image Elements

const detailImage = document.querySelector("#detail-image");

const productThumbnails = document.querySelector("#product-thumbnails");

const mainProductImage = document.querySelector("#main-product-image");

const imageModal = document.querySelector("#image-modal");

const zoomImage = document.querySelector("#zoom-image");

const closeImageBtn = document.querySelector("#close-image");

// Quantity Elements

const decreaseQuantityBtn = document.querySelector("#decrease-quantity");

const increaseQuantityBtn = document.querySelector("#increase-quantity");

const productQuantity = document.querySelector("#product-quantity");

const detailCartBtn = document.querySelector("#detail-cart-btn");

const detailWishlistBtn = document.querySelector("#detail-wishlist-btn");

let quantity = 1;

// Product Colors

const productColors = {

    "Ivory": "#fffff0",
    "Green": "#238b45",
    "Red": "#d71920",
    "White": "#ffffff",
    "Gold": "#d4af37",
    "Red and Gold": "linear-gradient(135deg, #d71920 50%, #d4af37 50%)"

};

// Create Product Rating

function createRating(rating) {

    let stars = "";

    for (let i = 1; i <= 5; i++) {

        if (i <= rating) {

            stars += '<i class="fa-solid fa-star"></i>';

        } else {

            stars += '<i class="fa-regular fa-star"></i>';

        }

    }

    return stars;

}

// Display Product Information

function displayProductDetails(product) {

    document.title = `${product.name} | Christ`;

    document.querySelector("#detail-name").textContent = product.name;

    document.querySelector("#detail-price").textContent = `$${product.price}`;

    document.querySelector("#detail-description").textContent =
        product.description;

    document.querySelector("#detail-color-name").textContent =
        product.color;

    document.querySelector("#color-circle").style.background =
        productColors[product.color] || "#dddddd";

    // Rating

    const ratingContainer = document.querySelector("#detail-rating");

    ratingContainer.innerHTML = createRating(product.rating);

    ratingContainer.setAttribute(
        "aria-label",
        `${product.rating} out of 5 stars`
    );

    document.querySelector("#review-rating").innerHTML =
        createRating(product.rating);

    // Product Image

    detailImage.src = product.image;

    detailImage.alt = product.name;

    zoomImage.src = product.image;

    zoomImage.alt = product.name;

    // Product Buttons

    detailCartBtn.dataset.id = product.id;

    detailWishlistBtn.dataset.id = product.id;

    // More Info

    document.querySelector("#more-info-text").textContent =
        `${product.description}
         This product is made from ${product.material.toLowerCase()}
         and comes in ${product.color.toLowerCase()}.
         It belongs to our ${product.category.toLowerCase()} collection.`;

    // Data Sheet

    document.querySelector("#table-name").textContent = product.name;

    document.querySelector("#table-category").textContent = product.category;

    document.querySelector("#table-material").textContent = product.material;

    document.querySelector("#table-color").textContent = product.color;

    document.querySelector("#table-price").textContent = `$${product.price}`;

}

// Product Gallery

function createProductGallery(product) {

    const imageViews = [
        "image-full",
        "image-top",
        "image-bottom"
    ];

    const viewNames = [
        "Full view",
        "Top detail",
        "Bottom detail"
    ];

    detailImage.className = "image-full";

    imageViews.forEach(function (view, index) {

        const thumbnail = document.createElement("button");

        thumbnail.type = "button";

        thumbnail.classList.add("thumbnail");

        thumbnail.setAttribute("aria-label", viewNames[index]);

        thumbnail.setAttribute("aria-pressed", "false");

        thumbnail.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}"
                 class="${view}">
        `;

        if (index === 0) {

            thumbnail.classList.add("active");

            thumbnail.setAttribute("aria-pressed", "true");

        }

        thumbnail.addEventListener("click", function () {

            const thumbnails = productThumbnails.querySelectorAll(".thumbnail");

            thumbnails.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });

            thumbnail.classList.add("active");

            thumbnail.setAttribute("aria-pressed", "true");

            detailImage.className = view;

        });

        productThumbnails.appendChild(thumbnail);

    });

}

// Image Zoom

mainProductImage.addEventListener("click", function () {

    imageModal.showModal();

});

closeImageBtn.addEventListener("click", function () {

    imageModal.close();

});

// Update Quantity

function updateQuantity() {

    productQuantity.textContent = quantity;

    detailCartBtn.dataset.quantity = quantity;

    decreaseQuantityBtn.disabled = quantity === 1;

    increaseQuantityBtn.disabled = quantity === 99;

}

// Increase Quantity

increaseQuantityBtn.addEventListener("click", function () {

    if (quantity < 99) {

        quantity++;

        updateQuantity();

    }

});

// Decrease Quantity

decreaseQuantityBtn.addEventListener("click", function () {

    if (quantity > 1) {

        quantity--;

        updateQuantity();

    }

});

// Product Tabs

const tabButtons = document.querySelectorAll(".tab-btn");

const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedTab = button.dataset.tab;

        tabButtons.forEach(function (item) {

            item.classList.remove("active");

            item.setAttribute("aria-pressed", "false");

        });

        tabContents.forEach(function (content) {

            content.classList.remove("active");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        document.getElementById(selectedTab).classList.add("active");

    });

});

// Related Products

function displayRelatedProducts(product) {

    const sameCategoryProducts = products.filter(function (item) {

        return item.category === product.category &&
               item.id !== product.id;

    });

    const otherProducts = products.filter(function (item) {

        return item.category !== product.category &&
               item.id !== product.id;

    });

    const relatedProducts = sameCategoryProducts
        .concat(otherProducts)
        .slice(0, 3);

    if (relatedProducts.length > 0) {

        relatedProductsSection.hidden = false;

        renderProducts(relatedProducts, relatedProductsGrid);

    }

}

// Email And Social Share

function setupProductSharing(product) {

    const pageURL = encodeURIComponent(window.location.href);

    const productName = encodeURIComponent(product.name);

    const productImageURL = new URL(product.image, window.location.href);

    document.querySelector("#email-product").href =
        `mailto:?subject=${productName}&body=${pageURL}`;

    document.querySelector("#facebook-share").href =
        `https://www.facebook.com/sharer/sharer.php?u=${pageURL}`;

    document.querySelector("#twitter-share").href =
        `https://twitter.com/intent/tweet?url=${pageURL}&text=${productName}`;

    document.querySelector("#pinterest-share").href =
        `https://www.pinterest.com/pin/create/button/?url=${pageURL}&media=${encodeURIComponent(productImageURL.href)}&description=${productName}`;

}

// Print Product

document.querySelector("#print-product").addEventListener("click", function () {

    window.print();

});

// Initial Page Load

if (selectedProduct && String(selectedProduct.id) === productId) {

    productDetailSection.hidden = false;

    displayProductDetails(selectedProduct);

    createProductGallery(selectedProduct);

    updateQuantity();

    displayRelatedProducts(selectedProduct);

    setupProductSharing(selectedProduct);

} else {

    productNotFound.hidden = false;

    document.title = "Product Not Found | Christ";

}