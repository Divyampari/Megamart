import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function Wishlist() {
  const { wishlist } =
    useContext(StoreContext);

  return (
    <div className="container">
      <h1>Wishlist</h1>

      {wishlist.map((item) => (
        <div
          key={item.id}
          className="cart-item"
        >
          <img
            src={item.thumbnail}
            alt={item.title}
          />

          <div>
            <h3>{item.title}</h3>

            <p> ₹ {(item.price * 45).toFixed(0)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Wishlist;