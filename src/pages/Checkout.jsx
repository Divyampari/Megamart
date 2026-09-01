import { useContext, useState } from "react";
import { StoreContext } from "../context/StoreContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const {
    cart,
    orders,
    setOrders,
    setCart,
  } = useContext(StoreContext);

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const [paymentMethod, setPaymentMethod] =
    useState("UPI");

  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [bank, setBank] = useState("");

  const [paymentStarted, setPaymentStarted] =
    useState(false);

  const [paymentSuccess, setPaymentSuccess] =
    useState(false);

  // Calculate total in USD
  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  // Convert to INR
  const totalInr = Math.round(total * 45);

  const formattedTotal =
    totalInr.toLocaleString("en-IN");

  // Start payment / confirmation
  const handlePayment = () => {
    // Delivery validation
    if (!name.trim() || !address.trim() || !phone.trim()) {
      alert("Please fill all delivery details.");
      return;
    }

    if (phone.length < 10) {
      alert("Please enter a valid phone number.");
      return;
    }

    // UPI validation
    if (paymentMethod === "UPI") {
      if (!upiId.trim()) {
        alert("Please enter your UPI ID.");
        return;
      }

      if (!upiId.includes("@")) {
        alert("Please enter a valid UPI ID.");
        return;
      }
    }

    // Card validation
    if (paymentMethod === "Credit / Debit Card") {
      if (
        !cardNumber ||
        !expiry ||
        !cvv
      ) {
        alert("Please fill all card details.");
        return;
      }

      if (cardNumber.length < 16) {
        alert("Please enter a valid 16-digit card number.");
        return;
      }

      if (cvv.length < 3) {
        alert("Please enter a valid CVV.");
        return;
      }
    }

    // Net banking validation
    if (paymentMethod === "Net Banking" && !bank) {
      alert("Please select your bank.");
      return;
    }

    // COD can directly be confirmed
    if (paymentMethod === "Cash on Delivery") {
      placeOrder();
      return;
    }

    // Show payment processing screen
    setPaymentStarted(true);

    setTimeout(() => {
      setPaymentSuccess(true);
    }, 1500);
  };

  // Place order after payment confirmation
  const placeOrder = () => {
    const newOrder = {
      id: Date.now(),

      customerName: name,
      address: address,
      phone: phone,

      total: total,

      items: cart.map((item) => ({
        ...item,
      })),

      date: new Date().toLocaleString(),

      paymentMethod: paymentMethod,

      paymentStatus:
        paymentMethod === "Cash on Delivery"
          ? "Pending"
          : "Paid",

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

    alert(
      "🎉 Order placed successfully!"
    );

    navigate("/orders");
  };

  // After successful demo payment
  const confirmPaidOrder = () => {
    placeOrder();
  };

  if (cart.length === 0) {
    return (
      <div className="checkout empty-checkout">
        <h1>Your Cart is Empty 🛒</h1>

        <p>
          Add some products before proceeding
          to checkout.
        </p>

        <button
          className="buttoncolor"
          onClick={() => navigate("/")}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  // Payment processing screen
  if (
    paymentStarted &&
    !paymentSuccess
  ) {
    return (
      <div className="payment-processing">

        <div className="processing-card">

          <div className="loading-circle">
            ⏳
          </div>

          <h1>
            Processing Payment
          </h1>

          <p>
            Please wait while we securely
            process your payment...
          </p>

          <h2>
            ₹{formattedTotal}
          </h2>

          <p className="secure-text">
            🔒 Demo Secure Payment
          </p>

        </div>

      </div>
    );
  }

  // Payment success screen
  if (
    paymentStarted &&
    paymentSuccess
  ) {
    return (
      <div className="payment-processing">

        <div className="processing-card success-card">

          <div className="success-icon">
            ✓
          </div>

          <h1>
            Payment Successful!
          </h1>

          <p>
            Your payment of
            <strong>
              {" "}₹{formattedTotal}
            </strong>{" "}
            has been confirmed.
          </p>

          <div className="payment-confirmation">

            <p>
              <strong>
                Payment Method:
              </strong>
              {" "}
              {paymentMethod}
            </p>

            <p>
              <strong>
                Payment Status:
              </strong>
              {" "}
              Paid
            </p>

          </div>

          <button
            className="buttoncolor"
            onClick={confirmPaidOrder}
          >
            Confirm & Place Order
          </button>

        </div>

      </div>
    );
  }

  return (
    <div className="checkout">

      <div className="checkout-header">
        <h1>Checkout</h1>

        <p>
          Complete your order securely
        </p>
      </div>

      {/* ================= DELIVERY ================= */}

      <div className="checkout-card">

        <h2>📦 Delivery Details</h2>

        <div className="form-group">

          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

        </div>

        <div className="form-group">

          <label>Delivery Address</label>

          <textarea
            placeholder="Enter your complete delivery address"
            value={address}
            onChange={(e) =>
              setAddress(e.target.value)
            }
          />

        </div>

        <div className="form-group">

          <label>Phone Number</label>

          <input
            type="tel"
            placeholder="Enter 10-digit phone number"
            value={phone}
            maxLength="10"
            onChange={(e) =>
              setPhone(
                e.target.value.replace(
                  /\D/g,
                  ""
                )
              )
            }
          />

        </div>

      </div>

      {/* ================= ORDER SUMMARY ================= */}

      <div className="checkout-card">

        <h2>🛒 Order Summary</h2>

        {cart.map((item) => (

          <div
            key={item.id}
            className="checkout-product"
          >

            <img
              src={item.thumbnail}
              alt={item.title}
            />

            <div className="checkout-product-info">

              <h3>
                {item.title}
              </h3>

              <p>
                Quantity: {item.quantity}
              </p>

              <p>
                ₹
                {Math.round(
                  item.price *
                    item.quantity *
                    35
                ).toLocaleString("en-IN")}
              </p>

            </div>

          </div>

        ))}

        <div className="checkout-total">

          <span>
            Total Amount
          </span>

          <strong>
            ₹{formattedTotal}
          </strong>

        </div>

      </div>

      {/* ================= PAYMENT ================= */}

      <div className="checkout-card payment-section">

        <h2>💳 Choose Payment Method</h2>

        <p className="payment-subtitle">
          Select your preferred payment option
        </p>

        <div className="payment-options">

          {/* UPI */}

          <label
            className={
              paymentMethod === "UPI"
                ? "payment-option active"
                : "payment-option"
            }
          >

            <input
              type="radio"
              value="UPI"
              checked={
                paymentMethod === "UPI"
              }
              onChange={(e) => {
                setPaymentMethod(
                  e.target.value
                );
                setPaymentStarted(false);
                setPaymentSuccess(false);
              }}
            />

            <span className="payment-icon">
              📱
            </span>

            <span>
              <strong>UPI</strong>
              <small>
                Google Pay, PhonePe, Paytm
              </small>
            </span>

          </label>

          {/* CARD */}

          <label
            className={
              paymentMethod ===
              "Credit / Debit Card"
                ? "payment-option active"
                : "payment-option"
            }
          >

            <input
              type="radio"
              value="Credit / Debit Card"
              checked={
                paymentMethod ===
                "Credit / Debit Card"
              }
              onChange={(e) => {
                setPaymentMethod(
                  e.target.value
                );
                setPaymentStarted(false);
                setPaymentSuccess(false);
              }}
            />

            <span className="payment-icon">
              💳
            </span>

            <span>
              <strong>
                Credit / Debit Card
              </strong>
              <small>
                Visa, Mastercard, RuPay
              </small>
            </span>

          </label>

          {/* NET BANKING */}

          <label
            className={
              paymentMethod ===
              "Net Banking"
                ? "payment-option active"
                : "payment-option"
            }
          >

            <input
              type="radio"
              value="Net Banking"
              checked={
                paymentMethod ===
                "Net Banking"
              }
              onChange={(e) => {
                setPaymentMethod(
                  e.target.value
                );
                setPaymentStarted(false);
                setPaymentSuccess(false);
              }}
            />

            <span className="payment-icon">
              🏦
            </span>

            <span>
              <strong>
                Net Banking
              </strong>
              <small>
                All major banks
              </small>
            </span>

          </label>

          {/* COD */}

          <label
            className={
              paymentMethod ===
              "Cash on Delivery"
                ? "payment-option active"
                : "payment-option"
            }
          >

            <input
              type="radio"
              value="Cash on Delivery"
              checked={
                paymentMethod ===
                "Cash on Delivery"
              }
              onChange={(e) => {
                setPaymentMethod(
                  e.target.value
                );
                setPaymentStarted(false);
                setPaymentSuccess(false);
              }}
            />

            <span className="payment-icon">
              📦
            </span>

            <span>
              <strong>
                Cash on Delivery
              </strong>
              <small>
                Pay when your order arrives
              </small>
            </span>

          </label>

        </div>

        {/* ================= UPI DETAILS ================= */}

        {paymentMethod === "UPI" && (

          <div className="payment-details">

            <h3>
              📱 Enter UPI Details
            </h3>

            <input
              type="text"
              placeholder="Enter UPI ID (example@upi)"
              value={upiId}
              onChange={(e) =>
                setUpiId(e.target.value)
              }
            />

            <p>
              🔒 Your payment information is
              securely processed.
            </p>

          </div>

        )}

        {/* ================= CARD DETAILS ================= */}

        {paymentMethod ===
          "Credit / Debit Card" && (

          <div className="payment-details">

            <h3>
              💳 Enter Card Details
            </h3>

            <input
              type="text"
              placeholder="Card Number"
              maxLength="16"
              value={cardNumber}
              onChange={(e) =>
                setCardNumber(
                  e.target.value.replace(
                    /\D/g,
                    ""
                  )
                )
              }
            />

            <div className="card-row">

              <input
                type="text"
                placeholder="MM/YY"
                maxLength="5"
                value={expiry}
                onChange={(e) =>
                  setExpiry(
                    e.target.value
                  )
                }
              />

              <input
                type="password"
                placeholder="CVV"
                maxLength="3"
                value={cvv}
                onChange={(e) =>
                  setCvv(
                    e.target.value.replace(
                      /\D/g,
                      ""
                    )
                  )
                }
              />

            </div>

            <p>
              🔒 Your card details are protected.
            </p>

          </div>

        )}

        {/* ================= BANK DETAILS ================= */}

        {paymentMethod ===
          "Net Banking" && (

          <div className="payment-details">

            <h3>
              🏦 Select Your Bank
            </h3>

            <select
              value={bank}
              onChange={(e) =>
                setBank(e.target.value)
              }
            >

              <option value="">
                Select Bank
              </option>

              <option>
                State Bank of India
              </option>

              <option>
                HDFC Bank
              </option>

              <option>
                ICICI Bank
              </option>

              <option>
                Axis Bank
              </option>

              <option>
                Kotak Mahindra Bank
              </option>

            </select>

          </div>

        )}

        {/* ================= COD ================= */}

        {paymentMethod ===
          "Cash on Delivery" && (

          <div className="cod-box">

            <h3>
              📦 Cash on Delivery
            </h3>

            <p>
              You can pay ₹
              {formattedTotal} in cash
              when your order is delivered.
            </p>

            <p>
              ✓ No online payment required
            </p>

          </div>

        )}

      </div>

      {/* ================= PAY BUTTON ================= */}

      <div className="checkout-action">

        <button
          className="buttoncolor pay-button"
          onClick={handlePayment}
        >

          {paymentMethod ===
          "Cash on Delivery"
            ? `📦 Confirm COD Order`
            : `💳 Pay ₹${formattedTotal}`}

        </button>

        <p className="secure-payment">
          🔒 Secure Demo Payment • Your information
          is protected
        </p>

      </div>

    </div>
  );
}

export default Checkout;