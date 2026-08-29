import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";

// Convert DummyJSON USD price to Indian Rupees
const getIndianPrice = (price) => {
  return Math.round(price * 35);
};

function ProductCard({ product }) {
  const navigate = useNavigate();

  const {
    addToCart,
    wishlist,
    addToWishlist,
    removeFromWishlist,
  } = useContext(StoreContext);

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  return (
    <div
      className="card"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div
        className="heart"
        onClick={(e) => {
          e.stopPropagation();

          if (isWishlisted) {
            removeFromWishlist(product.id);
          } else {
            addToWishlist(product);
          }
        }}
      >
        {isWishlisted ? (
          <FaHeart color="red" size={25} />
        ) : (
          <FaRegHeart size={25} />
        )}
      </div>

      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <div className="product-rating">
        <span className="stars">⭐</span>

        <span>{product.rating}</span>

        <span className="rating-text">
          / 5
        </span>
      </div>

      <p>
        ₹{getIndianPrice(product.price).toLocaleString("en-IN")}
      </p>

      <button
        onClick={(e) => {
          e.stopPropagation();
          addToCart(product);
        }}
      >
        Add To Cart
      </button>
    </div>
  );
}

export default ProductCard;