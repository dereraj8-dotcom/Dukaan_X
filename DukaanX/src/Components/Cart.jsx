
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Cart.css";

function Cart() {

    const [cart, setCart] = useState(
        JSON.parse(localStorage.getItem("cart")) || []
    );

    // Update Cart
    function updateCart(updatedCart) {
        setCart(updatedCart);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
    }

    // Increase Quantity
    function increaseQuantity(id) {

        const updatedCart = cart.map((item) =>
            item.id === id
                ? { ...item, quantity: (item.quantity || 1) + 1 }
                : item
        );

        updateCart(updatedCart);
    }

    // Decrease Quantity
    function decreaseQuantity(id) {

        const updatedCart = cart
            .map((item) =>
                item.id === id
                    ? { ...item, quantity: (item.quantity || 1) - 1 }
                    : item
            )
            .filter((item) => item.quantity > 0);

        updateCart(updatedCart);
    }

    // Remove Product
    function removeProduct(id) {

        const updatedCart = cart.filter((item) => item.id !== id);

        updateCart(updatedCart);
    }

    // Clear Cart
    function clearCart() {
        updateCart([]);
    }

    // Calculate Total
    const totalPrice = cart.reduce(
        (total, item) => total + item.price * (item.quantity || 1),
        0
    );

    // Total Items
    const totalItems = cart.reduce(
        (total, item) => total + (item.quantity || 1),
        0
    );

    return (
        <div className="cart-page">

            <div className="cart-heading">
                <h1>My Shopping Cart</h1>
                <p>Review your products before checkout</p>
            </div>

            {cart.length === 0 ? (

                <div className="empty-cart">
                    <h2>Your Cart is Empty!</h2>
                    <p>Looks like you haven't added anything yet.</p>

                    <Link to="/Products" className="continue-btn">
                        Continue Shopping
                    </Link>
                </div>

            ) : (

                <div className="cart-container">

                    <div className="cart-products">

                        <div className="cart-top">
                            <h2>Cart Items ({totalItems})</h2>

                            <button onClick={clearCart}>
                                Clear Cart
                            </button>
                        </div>

                        {cart.map((item) => (

                            <div className="cart-item" key={item.id}>

                                <img src={item.image} alt={item.name} />

                                <div className="cart-item-info">

                                    <h3>{item.name}</h3>
                                    <p>{item.brand}</p>
                                    <h4>₹{item.price.toLocaleString("en-IN")}</h4>

                                    <div className="quantity-box">

                                        <button onClick={() => decreaseQuantity(item.id)}>
                                            -
                                        </button>

                                        <span>{item.quantity || 1}</span>

                                        <button onClick={() => increaseQuantity(item.id)}>
                                            +
                                        </button>

                                    </div>

                                </div>

                                <button
                                    className="remove-btn"
                                    onClick={() => removeProduct(item.id)}
                                >
                                    Remove
                                </button>

                            </div>

                        ))}

                    </div>

                    <div className="cart-summary">

                        <h2>Order Summary</h2>

                        <div>
                            <span>Total Items</span>
                            <span>{totalItems}</span>
                        </div>

                        <div>
                            <span>Subtotal</span>
                            <span>₹{totalPrice.toLocaleString("en-IN")}</span>
                        </div>

                        <div>
                            <span>Delivery</span>
                            <span>Free</span>
                        </div>

                        <hr />

                        <div className="cart-total">
                            <strong>Total Amount</strong>
                            <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
                        </div>

                        <Link to="/Checkout" className="checkout-btn">
    Proceed to Checkout
</Link>

                        <Link to="/Products" className="back-shopping">
                            Continue Shopping
                        </Link>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Cart;
