import './Footer.css';
import { Link } from "react-router-dom";

function Footer(){
    return(
        <>
            <footer className="footer">
                <div className="footer-container">
                    <div className="footer-about">
                        <Link to="/" className="footer-logo">
                            Dukaan<span>X</span>
                        </Link>
                        <p>
                            Your one-stop destination for online shopping.
                            Discover products across categories and enjoy a
                            convenient shopping experience.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h3>Quick Links</h3>
                        <Link to="/">Home</Link>
                        <Link to="/Products">Products</Link>
                        <Link to="/Categories">Categories</Link>
                        <Link to="/Cart">Cart</Link>
                    </div>

                    <div className="footer-links">
                        <h3>Customer Support</h3>
                        <Link to="/Contact">Contact &amp; Help</Link>
                        <Link to="/About">About Us</Link>
                    </div>

                    <div className="footer-contact">
                        <h3>Get in Touch</h3>
                        <p>Email: support@dukaanx.com</p>
                        <p>Shop Smart. Shop with DukaanX.</p>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        &copy; {new Date().getFullYear()} DukaanX.
                        All rights reserved.
                    </p>
                </div>
            </footer>
        </>
    );
}

export default Footer;