// Create Product Card

function createProductCard(product) {

    let newLabel = "";

    if (product.isNew) {

        newLabel = '<span class="product-new">New</span>';

    }

    return `
        <article class="product-card">

            <div class="product-image">

                <a href="product-detail.html?id=${product.id}">

                    <img src="${product.image}"
                         alt="${product.name}"
                         loading="lazy">

                </a>

                <button type="button"
                        class="product-wishlist"
                        data-id="${product.id}"
                        aria-label="Add ${product.name} to wishlist"
                        aria-pressed="false">

                    <i class="fa-regular fa-heart"></i>

                </button>

                ${newLabel}

            </div>

            <div class="product-info">

                <h3 class="product-title">

                    <a href="product-detail.html?id=${product.id}">
                        ${product.name}
                    </a>

                </h3>

                <p class="product-category">
                    ${product.category}
                </p>

                <p class="product-price">
                    $${product.price}
                </p>

                <button type="button"
                        class="btn add-to-cart-btn"
                        data-id="${product.id}">

                    Add to Cart

                </button>

            </div>

        </article>
    `;

}

// Render Products

function renderProducts(productList, container) {

    let cardsHTML = "";

    productList.forEach(function (product) {

        cardsHTML += createProductCard(product);

    });

    container.innerHTML = cardsHTML;

    // Update Wishlist Hearts

    updateWishlistButtons();

}