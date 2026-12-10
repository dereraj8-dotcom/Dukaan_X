
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout() {

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [payment, setPayment] = useState("UPI");

    const navigate = useNavigate();

    function placeOrder(e) {

        e.preventDefault();

        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        if (cart.length === 0) {
            alert("Cart is Empty!");
            return;
        }

        const total = cart.reduce(
            (sum, item) => sum + item.price * (item.quantity || 1),
            0
        );

        const order = {
            name,
            phone,
            address,
            payment,
            products: cart,
            total,
            orderId: Date.now()
        };

        localStorage.setItem("lastOrder", JSON.stringify(order));
        localStorage.removeItem("cart");

        navigate("/Bill");
    }

    return (
        <div className="checkout-page">

            <h1>Checkout</h1>

            <form onSubmit={placeOrder}>

                <h2>Customer Details</h2>

                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="tel"
                    placeholder="Phone Number"
                    pattern="[0-9]{10}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Delivery Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                />

                <h2>Payment Method</h2>

                <label>
                    <input
                        type="radio"
                        value="UPI"
                        checked={payment === "UPI"}
                        onChange={(e) => setPayment(e.target.value)}
                    />
                    UPI
                </label>

                <label>
                    <input
                        type="radio"
                        value="Card"
                        checked={payment === "Card"}
                        onChange={(e) => setPayment(e.target.value)}
                    />
                    Debit / Credit Card
                </label>

                <label>
                    <input
                        type="radio"
                        value="Cash on Delivery"
                        checked={payment === "Cash on Delivery"}
                        onChange={(e) => setPayment(e.target.value)}
                    />
                    Cash on Delivery
                </label>

                <button type="submit">Place Order</button>

            </form>

        </div>
    );
}

export default Checkout;
