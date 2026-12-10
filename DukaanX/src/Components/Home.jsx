
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const product = [
  {
    id: 1,
    name: "Phone",
    type: "Electronics",
    rating: "4.4",
    price: "18,999",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTjmDV8PX6h-g24-hrKEt0cdsjeXb7p4C0BWl6VmHfjg&s=10",
  },
  {
    id: 2,
    name: "Headphone",
    type: "Electronics",
    rating: "4.1",
    price: "5,000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrf6yaiZgsDa9FegjeUpy9jDvM05S00QBK5QwcDzlkjQ&s=10",
  },
  {
    id: 3,
    name: "TV",
    type: "Electronics",
    rating: "4.0",
    price: "45,000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-QmqiT2PN3xDzHrfVBQXX_wHS0LS-qCzknvraqcTLqg&s=10",
  },
  {
    id: 4,
    name: "Denim Jacket",
    type: "Fashion & Style",
    rating: "4.3",
    price: "3,999",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-HNZq9bQzliX_EWg9MeuzTziRiC-l7XKrSkU3JFNNFg&s=10",
  },
  {
    id: 5,
    name: "Bag",
    type: "Fashion & Style",
    rating: "4.4",
    price: "1,999",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRE2Y4J43CqkETY-nzcJ2VzeUlQNOlWR7CWLlevOO-zg&s=10",
  },
  {
    id: 6,
    name: "Table Lamp",
    type: "Home & Kitchen",
    rating: "4.2",
    price: "2,599",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7dorcGCu68mBBDNzICrovVp4BxeQXjMS0HstLk18MRw&s=10",
  },
];

const upSale = [
  {
    id: 1,
    name: "Smartphone",
    type: "Latest Electronics",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
  },
  {
    id: 2,
    name: "Fashion Collection",
    type: "Trending Fashion",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500",
  },
  {
    id: 3,
    name: "Home Decoration",
    type: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500",
  },
];

function Home() {

  const [search, setSearch] = useState("");

  const filteredProducts = product.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="home-page">

        {/* Hero Section */}
        <section className="home-hero">

          <div className="hero-content">

            <span className="hero-tag">
              Welcome To DukaanX
            </span>

            <h1>
              Your Choice,
              <span> Your Experience.</span>
            </h1>

            <p>
              Discover new products, add your favourite items to your cart,
              and enjoy an unforgettable shopping experience.
            </p>

            <div className="hero-buttons">

              <Link to="/Products" className="hero-btn">
                Explore Products →
              </Link>

            </div>

          </div>

          <div className="hero-decoration">

            <div className="floating-bag">🛍️</div>
            <div className="floating-star">✨</div>
            <div className="floating-cart">🛒</div>
            <div className="floating-gift">🎁</div>

          </div>

        </section>

        {/* Search Section */}
        <section className="home-search">

          <span className="section-label">
            FIND WHAT YOU LOVE
          </span>

          <h2>Find Your Favourite Products</h2>

          <p>
            Search and discover products from our collection.
          </p>

          <div className="search-box">

            <span>⌕</span>

            <input
              type="text"
              placeholder="Search products by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <Link to="/Products">
              Explore
            </Link>

          </div>

        </section>

        {/* Featured Products */}
        <section className="home-section">

          <div className="section-heading">

            <div>

              <span className="section-label">
                BEST SELLERS
              </span>

              <h2>Featured Products</h2>

              <p>
                Discover our most popular products.
              </p>

            </div>

            <Link to="/Products" className="view-all">
              View All →
            </Link>

          </div>

          <div className="product-grid">

            {filteredProducts.length > 0 ? (

              filteredProducts.map((product) => (

                <div className="home-product-card" key={product.id}>

                  <div className="product-image">

                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    <span className="product-rating">
                      ★ {product.rating}
                    </span>

                  </div>

                  <div className="product-info">

                    <h3>{product.name}</h3>

                    <p>{product.type}</p>

                    <h6>₹{product.price}</h6>

                    <Link to="/Products" className="book-btn">
                      View Product →
                    </Link>

                  </div>

                </div>

              ))

            ) : (

              <p className="no-products">
                No products found.
              </p>

            )}

          </div>

        </section>

        {/* Trending Section */}
        <section className="trending-section">

          <div className="trending-content">

            <span className="section-label">
              TRENDING NOW
            </span>

            <h2>
              Shop Smart. Shop Better.
              Find Everything You Love.
            </h2>

            <p>
              Explore amazing products across electronics, fashion,
              home and kitchen. Everything you need in one place.
            </p>

            <Link to="/Products" className="hero-btn">
              Discover More →
            </Link>

          </div>

          <div className="trending-decoration">
            🛍️
          </div>

        </section>

        {/* Trending Products */}
        <section className="home-section upsale-section">

          <div className="section-heading">

            <div>

              <span className="section-label">
                SHOP THE LATEST
              </span>

              <h2>Trending Collections</h2>

              <p>
                Explore the latest collections and popular categories.
              </p>

            </div>

            <Link to="/Products" className="view-all">
              Explore More →
            </Link>

          </div>

          <div className="upsale-grid">

            {upSale.map((upSale) => (

              <div className="upsale-card" key={upSale.id}>

                <img
                  src={upSale.image}
                  alt={upSale.name}
                />

                <div className="upsale-info">

                  <span>{upSale.type}</span>

                  <h3>{upSale.name}</h3>

                  <Link to="/Products">
                    Explore Products →
                  </Link>

                </div>

              </div>

            ))}

          </div>

        </section>

        {/* Why Choose Us */}
        <section className="why-section">

          <span className="section-label">
            WHY CHOOSE DUKAANX
          </span>

          <h2>
            Everything You Need, One Destination
          </h2>

          <div className="why-grid">

            <div className="why-card">

              <div>🚚</div>

              <h3>Fast Delivery</h3>

              <p>
                Get your favourite products delivered right to your doorstep.
              </p>

            </div>

            <div className="why-card">

              <div>🔒</div>

              <h3>Secure Shopping</h3>

              <p>
                Enjoy a safe and secure online shopping experience.
              </p>

            </div>

            <div className="why-card">

              <div>⭐</div>

              <h3>Quality Products</h3>

              <p>
                Discover quality products at affordable prices.
              </p>

            </div>

          </div>

        </section>

        {/* Bottom Banner */}
        <section className="home-banner">

          <h2>Ready to Start Shopping?</h2>

          <p>
            Explore our collection and find your favourite products today.
          </p>

          <Link to="/Products">
            Start Shopping →
          </Link>

        </section>

      </div>
    </>
  );
}

export default Home;
