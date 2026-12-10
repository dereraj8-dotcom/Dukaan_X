
import { useState } from "react";
import "./Products.css";

const productData = [
    // Electronics
    {
        id: 1,
        name: "Smartphone",
        category: "Electronics",
        brand: "Samsung",
        price: 18999,
        rating: "4.4",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
        description: "Latest smartphone with powerful performance and excellent camera."
    },
    {
        id: 2,
        name: "Headphone",
        category: "Electronics",
        brand: "Boat",
        price: 5000,
        rating: "4.1",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        description: "Wireless headphones with clear sound and comfortable design."
    },
    {
        id: 3,
        name: "Smart TV",
        category: "Electronics",
        brand: "LG",
        price: 45000,
        rating: "4.5",
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500",
        description: "Smart LED TV with stunning picture quality."
    },
    {
        id: 4,
        name: "Laptop",
        category: "Electronics",
        brand: "HP",
        price: 55000,
        rating: "4.6",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
        description: "Powerful laptop for work, study and entertainment."
    },

    // Fashion & Style
    {
        id: 5,
        name: "Denim Jacket",
        category: "Fashion & Style",
        brand: "Levis",
        price: 3999,
        rating: "4.3",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
        description: "Stylish denim jacket for everyday casual wear."
    },
    {
        id: 6,
        name: "Travel Bag",
        category: "Fashion & Style",
        brand: "Skybags",
        price: 1999,
        rating: "4.4",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        description: "Spacious and stylish travel bag."
    },
    {
        id: 7,
        name: "Running Shoes",
        category: "Fashion & Style",
        brand: "Nike",
        price: 2999,
        rating: "4.6",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        description: "Comfortable running shoes for daily activities."
    },
    {
        id: 8,
        name: "Wrist Watch",
        category: "Fashion & Style",
        brand: "Fossil",
        price: 4999,
        rating: "4.5",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description: "Elegant wrist watch with a modern design."
    },

    // Home & Kitchen
    {
        id: 9,
        name: "Table Lamp",
        category: "Home & Kitchen",
        brand: "Philips",
        price: 2599,
        rating: "4.2",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
        description: "Modern table lamp for your bedroom and study."
    },
    {
        id: 10,
        name: "Coffee Maker",
        category: "Home & Kitchen",
        brand: "Philips",
        price: 3499,
        rating: "4.3",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
        description: "Easy-to-use coffee maker for your daily coffee."
    },
    {
        id: 11,
        name: "Sofa",
        category: "Home & Kitchen",
        brand: "Urban Living",
        price: 15999,
        rating: "4.5",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
        description: "Comfortable sofa for your living room."
    },
    {
        id: 12,
        name: "Dining Chair",
        category: "Home & Kitchen",
        brand: "HomeStyle",
        price: 2499,
        rating: "4.2",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=500",
        description: "Modern and comfortable dining chair."
    },

    // Sports
    {
        id: 13,
        name: "Football",
        category: "Sports",
        brand: "Nivia",
        price: 799,
        rating: "4.4",
        image: "https://images.unsplash.com/photo-1614632537190-23e4b4a1c4e5?w=500",
        description: "Quality football for outdoor sports and practice."
    },
    {
        id: 14,
        name: "Gym Dumbbells",
        category: "Sports",
        brand: "FitPro",
        price: 1499,
        rating: "4.3",
        image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500",
        description: "Durable dumbbells for home workouts."
    },
    {
        id: 15,
        name: "Cricket Bat",
        category: "Sports",
        brand: "SG",
        price: 2499,
        rating: "4.5",
        image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500",
        description: "Quality cricket bat for practice and matches."
    },
    {
        id: 16,
        name: "Sports Shoes",
        category: "Sports",
        brand: "Adidas",
        price: 3499,
        rating: "4.4",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500",
        description: "Comfortable shoes for sports and fitness."
    },

    // Beauty
    {
        id: 17,
        name: "Perfume",
        category: "Beauty",
        brand: "Fogg",
        price: 999,
        rating: "4.2",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
        description: "Refreshing fragrance for everyday use."
    },
    {
        id: 18,
        name: "Skincare Set",
        category: "Beauty",
        brand: "Minimalist",
        price: 1499,
        rating: "4.5",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500",
        description: "Daily skincare essentials for your routine."
    },
    {
        id: 19,
        name: "Makeup Kit",
        category: "Beauty",
        brand: "Maybelline",
        price: 1999,
        rating: "4.4",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
        description: "Makeup essentials for everyday styling."
    },
    {
        id: 20,
        name: "Face Cream",
        category: "Beauty",
        brand: "Nivea",
        price: 499,
        rating: "4.1",
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500",
        description: "Moisturizing face cream for daily skincare."
    },

    // Books & Stationery
    {
        id: 21,
        name: "Notebook",
        category: "Books & Stationery",
        brand: "Classmate",
        price: 199,
        rating: "4.3",
        image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500",
        description: "Premium notebook for notes and daily writing."
    },
    {
        id: 22,
        name: "Pen Set",
        category: "Books & Stationery",
        brand: "Parker",
        price: 599,
        rating: "4.4",
        image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=500",
        description: "Smooth writing pen set for everyday use."
    },
    {
        id: 23,
        name: "Backpack",
        category: "Books & Stationery",
        brand: "American Tourister",
        price: 1299,
        rating: "4.3",
        image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=500",
        description: "Useful backpack for college and everyday use."
    },
    {
        id: 24,
        name: "Desk Organizer",
        category: "Books & Stationery",
        brand: "HomeStyle",
        price: 499,
        rating: "4.2",
        image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=500",
        description: "Keep your study table and workspace organized."
    }
];

const categories = [
    "All",
    "Electronics",
    "Fashion & Style",
    "Home & Kitchen",
    "Sports",
    "Beauty",
    "Books & Stationery"
];

// Product Card Component
function ProductCard({ product, viewDetails, addToCart }) {

    return (
        <div className="product-card">

            <div className="product-image">

                <img src={product.image} alt={product.name} />

                <span className="product-rating">
                    ★ {product.rating}
                </span>

            </div>

            <div className="product-info">

                <h3>{product.name}</h3>

                <p>{product.category} • {product.brand}</p>

                <h4>₹{product.price}</h4>

                <button
                    className="product-view-btn"
                    onClick={() => viewDetails(product)}
                >
                    View Details
                </button>

                <button
                    className="product-cart-btn"
                    onClick={() => addToCart(product)}
                >
                    Add to Cart
                </button>

            </div>

        </div>
    );
}

// Main Products Component
function Products() {

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedProduct, setSelectedProduct] = useState(null);

    // Search and Category Filter
    const filteredProducts = productData.filter((product) => {

        return product.name.toLowerCase().includes(search.toLowerCase()) &&
            (selectedCategory === "All" || product.category === selectedCategory);

    });

    // View Product Details
    function viewDetails(product) {
        setSelectedProduct(product);
    }

    // Close Product Details
    function closeDetails() {
        setSelectedProduct(null);
    }

    // Add to Cart
    function addToCart(product) {

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Product Added to Cart!");
    }

    return (
        <div className="products-page">

            {/* Page Heading */}
            <section className="products-hero">

                <span>WELCOME TO DUKAANX</span>

                <h1>Discover Your Favourite Products</h1>

                <p>
                    Explore our latest products and find everything you need!
                </p>

            </section>

            {/* Search Section */}
            <section className="product-filter-section">

                <div className="product-search-box">

                    <input
                        type="text"
                        placeholder="Search your favourite products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <span>🔍</span>

                </div>

                {/* Category Filter */}
                <div className="category-section">

                    <h3>Browse By Category</h3>

                    <div className="category-buttons">

                        {categories.map((category) => (

                            <button
                                key={category}
                                className={selectedCategory === category ? "category-btn selected" : "category-btn"}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category}
                            </button>

                        ))}

                    </div>

                </div>

            </section>

            {/* All Products */}
            <section className="product-list-section">

                <div className="product-section-heading">

                    <div>
                        <span>EXPLORE PRODUCTS</span>
                        <h2>All Products</h2>
                    </div>

                    <p>{filteredProducts.length} Products</p>

                </div>

                <div className="product-grid">

                    {filteredProducts.length > 0 ? (

                        filteredProducts.map((product) => (

                            <ProductCard
                                key={product.id}
                                product={product}
                                viewDetails={viewDetails}
                                addToCart={addToCart}
                            />

                        ))

                    ) : (

                        <p className="no-products">
                            No products found!
                        </p>

                    )}

                </div>

            </section>

            {/* Product Details Modal */}
            {selectedProduct && (

                <div
                    className="product-modal-overlay"
                    onClick={closeDetails}
                >

                    <div
                        className="product-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            className="modal-close-btn"
                            onClick={closeDetails}
                        >
                            ✕
                        </button>

                        <div className="modal-product-content">

                            <div className="modal-product-image">

                                <img
                                    src={selectedProduct.image}
                                    alt={selectedProduct.name}
                                />

                            </div>

                            <div className="modal-product-info">

                                <span className="modal-category">
                                    {selectedProduct.category}
                                </span>

                                <h2>{selectedProduct.name}</h2>

                                <div className="modal-rating">
                                    ★ {selectedProduct.rating} / 5
                                </div>

                                <h3>₹{selectedProduct.price}</h3>

                                <p className="modal-description">
                                    {selectedProduct.description}
                                </p>

                                <div className="product-detail-list">

                                    <p>
                                        <strong>Brand: </strong>
                                        {selectedProduct.brand}
                                    </p>

                                    <p>
                                        <strong>Category: </strong>
                                        {selectedProduct.category}
                                    </p>

                                    <p>
                                        <strong>Price: </strong>
                                        ₹{selectedProduct.price}
                                    </p>

                                </div>

                                <button
                                    className="product-cart-btn"
                                    onClick={() => addToCart(selectedProduct)}
                                >
                                    Add to Cart
                                </button>

                                <button
                                    className="modal-done-btn"
                                    onClick={closeDetails}
                                >
                                    Close Details
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Products;
