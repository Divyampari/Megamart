import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useContext(StoreContext);

  // Calculate total in USD
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Convert to INR
  const totalInr = Math.round(total * 45).toLocaleString("en-IN");

  return (
    <div className="container">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <h2>Your Cart is Empty</h2>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img
                src={item.thumbnail}
                alt={item.title}
              />

              <div>
                <h3>{item.title}</h3>

                <p>
                  <strong>Price:</strong> ₹{" "}
                  {Math.round(item.price * 45).toLocaleString("en-IN")}
                </p>

                <p>
                  <strong>Quantity:</strong> {item.quantity}
                </p>

                <p>
                  <strong>Subtotal:</strong> ₹{" "}
                  {Math.round(item.price * item.quantity * 45).toLocaleString(
                    "en-IN"
                  )}
                </p>
                
                <button onClick={() => increaseQty(item.id)}>
                  +
                </button>
                

                <button onClick={() => decreaseQty(item.id)}>
                  -
                </button>

                <button onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="cart-total">
            <h2>Cart Total: ₹ {totalInr}</h2>

            <Link to="/checkout">
              <button className="checkout-btn">
                Proceed To Checkout
              </button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;