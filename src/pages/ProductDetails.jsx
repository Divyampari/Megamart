import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const {
    addToCart,
    addToWishlist,
  } = useContext(StoreContext);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details">
      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <div>
        <h1>{product.title}</h1>

        <p>{product.description}</p>

        <h2>₹ {(product.price * 85).toFixed(0)}</h2>

        <p>⭐ {product.rating}</p>

        <button
          onClick={() => addToCart(product)}
        >
          Add To Cart
        </button>

        <button
          onClick={() =>
            addToWishlist(product)
          }
        >
          ❤️ Wishlist
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;