import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";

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
      onClick={() =>
        navigate(`/product/${product.id}`)
      }
    >

      <div
        className="heart"
        onClick={(e) => {
          e.stopPropagation();

          if (isWishlisted)
            removeFromWishlist(product.id);
          else
            addToWishlist(product);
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

      <p>
        ₹{" "}
        {Math.round(product.price * 85).toLocaleString(
          "en-IN"
        )}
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