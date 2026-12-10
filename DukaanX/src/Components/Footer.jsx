import './Footer.css';
function Footer(){
    return(
        <>
        
<footer className="footer">
    <div className="footer-container">

        <div className="footer-about">
            <a href="/" className="footer-logo">
                Shop<span>Ease</span>
            </a>

            <p>
                Your one-stop destination for online shopping.
                Discover amazing products, explore great deals,
                and enjoy a convenient shopping experience.
            </p>
        </div>

        <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="/products">Products</a>
            <a href="/categories">Categories</a>
            <a href="/wishlist">Wishlist</a>
        </div>

        <div className="footer-links">
            <h3>Customer Support</h3>
            <a href="/contact">Contact Us</a>
            <a href="/about">About Us</a>
            <a href="/faq">FAQs</a>
            <a href="/privacy">Privacy Policy</a>
        </div>

        <div className="footer-contact">
            <h3>Get in Touch</h3>
            <p>Email: support@shopease.com</p>
            <p>Shop Smart. Shop Easy. Enjoy More!</p>
        </div>

    </div>

    <div className="footer-bottom">
        <p>
            &copy; {new Date().getFullYear()} ShopEase.
            All rights reserved.
        </p>
    </div>
</footer>

        </>
    );
}

export default Footer;