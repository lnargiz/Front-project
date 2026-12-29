// Products Data

const products = [

    {
        id: 1,
        name: "Holiday Candle",
        price: 38,
        category: "Candles",
        image: "assets/images/products/product-1.jpg",
        description: "A beautiful ivory Christmas candle decorated with evergreen branches, pine cones and red berries. Perfect for creating a warm holiday atmosphere.",
        material: "Wax",
        color: "Ivory",
        rating: 5,
        isNew: true,
        isFeatured: true
    },

    {
        id: 2,
        name: "Christmas Tree",
        price: 78,
        category: "Christmas Trees",
        image: "assets/images/products/product-2.jpg",
        description: "A festive Christmas tree decorated with colorful ornaments, golden lights and a beautiful star. A wonderful decoration for your home.",
        material: "Artificial Pine",
        color: "Green",
        rating: 5,
        isNew: false,
        isFeatured: true
    },

    {
        id: 3,
        name: "Santa Claus Doll",
        price: 25,
        category: "Decorations",
        image: "assets/images/products/product-3.jpg",
        description: "A cheerful Santa Claus decoration that brings joy and Christmas spirit to your home. A lovely holiday gift for your loved ones.",
        material: "Resin",
        color: "Red",
        rating: 4,
        isNew: false,
        isFeatured: true
    },

    {
        id: 4,
        name: "Holiday Cap",
        price: 18,
        category: "Accessories",
        image: "assets/images/products/product-4.jpg",
        description: "A classic red Santa hat with a soft white trim and pom-pom. Perfect for Christmas parties, family celebrations and holiday photos.",
        material: "Polyester",
        color: "Red",
        rating: 5,
        isNew: true,
        isFeatured: true
    },

    {
        id: 5,
        name: "Holiday Doll",
        price: 28,
        category: "Decorations",
        image: "assets/images/products/product-5.jpg",
        description: "A charming snowman decoration wearing a red winter hat and scarf. A delightful addition to your Christmas decoration collection.",
        material: "Resin",
        color: "White",
        rating: 4,
        isNew: false,
        isFeatured: true
    },

    {
        id: 6,
        name: "Golden Candle Set",
        price: 42,
        category: "Candles",
        image: "assets/images/products/product-6.jpg",
        description: "An elegant set of golden candles decorated with Christmas greenery and ribbons. Ideal for festive dinner tables and holiday celebrations.",
        material: "Wax",
        color: "Gold",
        rating: 5,
        isNew: false,
        isFeatured: true
    },

    {
        id: 7,
        name: "Red Christmas Candle",
        price: 32,
        category: "Candles",
        image: "assets/images/products/product-7.jpg",
        description: "A vibrant red Christmas candle surrounded by festive holly leaves and berries. A perfect choice for traditional Christmas decorations.",
        material: "Wax",
        color: "Red",
        rating: 4,
        isNew: true,
        isFeatured: false
    },

    {
        id: 8,
        name: "Candy Cane Candles",
        price: 46,
        category: "Candles",
        image: "assets/images/products/product-8.jpg",
        description: "A decorative pair of striped Christmas candles inspired by traditional candy canes. Designed to brighten your holiday celebrations.",
        material: "Wax",
        color: "Red and Gold",
        rating: 5,
        isNew: false,
        isFeatured: false
    },

    {
        id: 9,
        name: "Ribbon Candle",
        price: 36,
        category: "Candles",
        image: "assets/images/products/product-9.jpg",
        description: "A festive Christmas candle finished with a beautiful red ribbon and evergreen branches. A lovely gift for the holiday season.",
        material: "Wax",
        color: "Red",
        rating: 4,
        isNew: true,
        isFeatured: false
    }

];

// Get Product By Id

function getProductById(id) {

    return products.find(function (product) {
        return product.id === Number(id);
    });

}

// Get Featured Products

function getFeaturedProducts() {

    return products.filter(function (product) {
        return product.isFeatured === true;
    });

}