import { useState, useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function Checkout() {
  const {
    cart,
    orders,
    setOrders,
    setCart,
  } = useContext(StoreContext);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (!name || !address || !phone) {
      alert("Please fill all details");
      return;
    }

    const newOrder = {
      id: Date.now(),

      customerName: name,
      address,
      phone,

      total,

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

    setOrders([
      ...orders,
      newOrder,
    ]);

    setCart([]);

    alert("Order Placed Successfully!");

    setName("");
    setAddress("");
    setPhone("");
  };

  return (
    <div className="checkout">

      <h1>Checkout</h1>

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
            ₹
            {(
              item.price *
              item.quantity *
              45
            ).toFixed(0)}
          </p>

        </div>
      ))}

      <h2>
        Total Amount: ₹
        {(total * 45).toFixed(0)}
      </h2>

      <button
        className="buttoncolor"
        onClick={handleCheckout}
      >
        Place Order
      </button>

    </div>
  );
}

export default Checkout;