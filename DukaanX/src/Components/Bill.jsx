
import "./Bill.css";

function Bill() {

    const order = JSON.parse(localStorage.getItem("lastOrder"));

    if (!order) {
        return (
            <div className="bill-page">
                <h2>No Order Found!</h2>
            </div>
        );
    }

    return (
        <div className="bill-page">

            <div className="bill-container">

                <div className="bill-heading">
                    <h1>DukaanX</h1>
                    <h2>Order Invoice</h2>
                    <p>Thank you for shopping with us!</p>
                </div>

                <hr />

                <p><strong>Order ID:</strong> {order.orderId}</p>
                <p><strong>Date:</strong> {order.date}</p>
                <p><strong>Name:</strong> {order.name}</p>
                <p><strong>Phone:</strong> {order.phone}</p>
                <p><strong>Address:</strong> {order.address}</p>
                <p><strong>Payment:</strong> {order.payment}</p>

                <hr />

                <h3>Purchased Products</h3>

                {order.products.map((item) => (

                    <div className="bill-item" key={item.id}>
                        <span>
                            {item.name} × {item.quantity || 1}
                        </span>

                        <span>
                            ₹{(item.price * (item.quantity || 1)).toLocaleString("en-IN")}
                        </span>
                    </div>

                ))}

                <hr />

                <h2 className="bill-total">
                    Total: ₹{order.total.toLocaleString("en-IN")}
                </h2>

                <p className="bill-thanks">Thank you! Visit Again.</p>

                <button onClick={() => window.print()}>
                    Print Bill
                </button>

            </div>

        </div>
    );
}

export default Bill;
