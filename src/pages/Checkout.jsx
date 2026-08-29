import { useState, useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const {
    cart,
    orders,
    setOrders,
    setCart,
    currentUser,
  } = useContext(StoreContext);

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  // Calculate total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalInr = Math.round(total * 35);
  const handleCheckout = () => {

    // 🔐 LOGIN CHECK
    if (!currentUser) {
      alert("Please login to place your order.");
      navigate("/login");
      return;
    }

    // Empty cart check
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    // Customer details check
    if (!name || !address || !phone) {
      alert("Please fill all details");
      return;
    }

    // Create order
    const newOrder = {
      id: Date.now(),

      customerName: name,
      address,
      phone,

      // Store INR amount
      total: totalInr,

      items: cart,

      date: new Date().toLocaleString(),

      // Order Tracking
      status: "Ordered",

      trackingSteps: [
        {
          name: "Ordered",
          completed: true,
        },
        {
          name: "Packed",
          completed: false,
        },
        {
          name: "Shipped",
          completed: false,
        },
        {
          name: "Out for Delivery",
          completed: false,
        },
        {
          name: "Delivered",
          completed: false,
        },
      ],
    };

    // Save order
    setOrders([
      ...orders,
      newOrder,
    ]);

    // Empty cart
    setCart([]);

    // Success message
    alert("🎉 Order Placed Successfully!");

    // Clear form
    setName("");
    setAddress("");
    setPhone("");

    // Go to Orders page
    navigate("/orders");
  };

  return (
    <div className="checkout">

      <h1>Checkout</h1>

      {/* ============================
          LOGIN MESSAGE
      ============================ */}

      {!currentUser && (
        <div className="login-required">

          <h3>🔐 Login Required</h3>

          <p>
            Please login to your MegaMart account
            before placing an order.
          </p>

          <button
            className="buttoncolor"
            onClick={() => navigate("/login")}
          >
            Login to Place Order
          </button>

        </div>
      )}

      {/* ============================
          CUSTOMER DETAILS
      ============================ */}

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br />

      <textarea
        placeholder="Address"
        value={address}
        onChange={(e) =>
          setAddress(e.target.value)
        }
      />

      <br />

      <input
        type="tel"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
      />

      {/* ============================
          ORDER SUMMARY
      ============================ */}

      <h2>Order Summary</h2>

      {cart.map((item) => (

        <div
          key={item.id}
          className="summary-item"
        >

          <p>
            {item.title}
          </p>

          <p>
            Qty: {item.quantity}
          </p>

          <p>
            ₹{" "}
            {Math.round(
              item.price *
              item.quantity *
              35
            ).toLocaleString("en-IN")}
          </p>

        </div>

      ))}

      {/* ============================
          TOTAL
      ============================ */}

      <h2>
        Total Amount: ₹{" "}
        {totalInr.toLocaleString("en-IN")}
      </h2>

      {/* ============================
          PLACE ORDER BUTTON
      ============================ */}

      <button
        className="buttoncolor"
        onClick={handleCheckout}
      >
        {currentUser
          ? "Place Order"
          : "Login to Place Order"}
      </button>

    </div>
  );
}

export default Checkout;