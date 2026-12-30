// Shop Elements

const shopProductsGrid = document.querySelector("#shop-products-grid");

const shopSearch = document.querySelector("#shop-search");

const categoryFilter = document.querySelector("#category-filter");

const sortFilter = document.querySelector("#sort-filter");

const resetFiltersBtn = document.querySelector("#reset-filters");

const productCount = document.querySelector("#product-count");

const pagination = document.querySelector("#pagination");

const emptyResult = document.querySelector("#empty-result");

// Pagination Settings

const productsPerPage = 6;

let currentPage = 1;

// Get Search And Category From URL

function loadFiltersFromURL() {

    const params = new URLSearchParams(window.location.search);

    const searchValue = params.get("q");

    const categoryValue = params.get("category");

    const sortValue = params.get("sort");

    const pageValue = Number(params.get("page"));

    if (searchValue) {
        shopSearch.value = searchValue;
    }

    if (categoryValue) {

        categoryFilter.value = categoryValue;

        if (categoryFilter.selectedIndex === -1) {
            categoryFilter.value = "all";
        }

    }

    if (sortValue) {

        sortFilter.value = sortValue;

        if (sortFilter.selectedIndex === -1) {
            sortFilter.value = "default";
        }

    }

    if (Number.isInteger(pageValue) && pageValue > 0) {
        currentPage = pageValue;
    }

}

// Update URL

function updateShopURL() {

    const params = new URLSearchParams();

    const searchValue = shopSearch.value.trim();

    if (searchValue !== "") {
        params.set("q", searchValue);
    }

    if (categoryFilter.value !== "all") {
        params.set("category", categoryFilter.value);
    }

    if (sortFilter.value !== "default") {
        params.set("sort", sortFilter.value);
    }

    if (currentPage > 1) {
        params.set("page", currentPage);
    }

    let newURL = window.location.pathname;

    if (params.toString() !== "") {
        newURL += "?" + params.toString();
    }

    if (window.location.protocol !== "file:") {
        window.history.replaceState(null, "", newURL);
    }

}

// Filter Products

function filterProducts() {

    const searchValue = shopSearch.value.trim().toLowerCase();

    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(function (product) {

        const productName = product.name.toLowerCase();

        const productCategory = product.category.toLowerCase();

        const matchesSearch =
            productName.includes(searchValue) ||
            productCategory.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    return filteredProducts;

}

// Sort Products

function sortProducts(productList) {

    const sortValue = sortFilter.value;

    switch (sortValue) {

        case "price-asc":

            productList.sort(function (a, b) {
                return a.price - b.price;
            });

            break;

        case "price-desc":

            productList.sort(function (a, b) {
                return b.price - a.price;
            });

            break;

        case "name-asc":

            productList.sort(function (a, b) {
                return a.name.localeCompare(b.name);
            });

            break;

        case "name-desc":

            productList.sort(function (a, b) {
                return b.name.localeCompare(a.name);
            });

            break;

        default:

            break;

    }

    return productList;

}

// Change Page

function changePage(pageNumber) {

    currentPage = pageNumber;

    displayShopProducts();

    document.querySelector(".shop-section").scrollIntoView({
        behavior: "smooth"
    });

}

// Create Pagination

function createPagination(totalProducts) {

    pagination.innerHTML = "";

    const totalPages = Math.ceil(totalProducts / productsPerPage);

    if (totalPages <= 1) {
        return;
    }

    // Previous Button

    const previousBtn = document.createElement("button");

    previousBtn.type = "button";

    previousBtn.innerHTML = '<i class="fa-solid fa-angle-left"></i>';

    previousBtn.setAttribute("aria-label", "Previous page");

    previousBtn.disabled = currentPage === 1;

    previousBtn.addEventListener("click", function () {

        changePage(currentPage - 1);

    });

    pagination.appendChild(previousBtn);

    // Page Numbers

    for (let i = 1; i <= totalPages; i++) {

        const pageBtn = document.createElement("button");

        pageBtn.type = "button";

        pageBtn.textContent = i;

        if (i === currentPage) {

            pageBtn.classList.add("active");

            pageBtn.setAttribute("aria-current", "page");

        }

        pageBtn.addEventListener("click", function () {

            changePage(i);

        });

        pagination.appendChild(pageBtn);

    }

    // Next Button

    const nextBtn = document.createElement("button");

    nextBtn.type = "button";

    nextBtn.innerHTML = '<i class="fa-solid fa-angle-right"></i>';

    nextBtn.setAttribute("aria-label", "Next page");

    nextBtn.disabled = currentPage === totalPages;

    nextBtn.addEventListener("click", function () {

        changePage(currentPage + 1);

    });

    pagination.appendChild(nextBtn);

}

// Display Shop Products

function displayShopProducts() {

    const filteredProducts = filterProducts();

    const sortedProducts = sortProducts(filteredProducts);

    const totalProducts = sortedProducts.length;

    const totalPages = Math.ceil(totalProducts / productsPerPage);

    if (currentPage > totalPages || currentPage < 1) {
        currentPage = 1;
    }

    const startIndex = (currentPage - 1) * productsPerPage;

    const endIndex = startIndex + productsPerPage;

    const visibleProducts = sortedProducts.slice(startIndex, endIndex);

    renderProducts(visibleProducts, shopProductsGrid);

    if (totalProducts === 0) {

        emptyResult.hidden = false;

        productCount.textContent = "0 products found";

    } else {

        emptyResult.hidden = true;

        const lastProduct = Math.min(endIndex, totalProducts);

        productCount.textContent =
            `Showing ${startIndex + 1} - ${lastProduct} of ${totalProducts} products`;

    }

    createPagination(totalProducts);

    updateShopURL();

}

// Apply Filters

function applyFilters() {

    currentPage = 1;

    displayShopProducts();

}

// Reset Filters

function resetFilters() {

    shopSearch.value = "";

    categoryFilter.value = "all";

    sortFilter.value = "default";

    currentPage = 1;

    displayShopProducts();

}

// Event Listeners

shopSearch.addEventListener("input", applyFilters);

categoryFilter.addEventListener("change", applyFilters);

sortFilter.addEventListener("change", applyFilters);

resetFiltersBtn.addEventListener("click", resetFilters);

// Initial Page Load

loadFiltersFromURL();

displayShopProducts();