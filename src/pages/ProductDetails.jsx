import { Link, useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { StoreContext } from "../context/StoreContext";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const {
    addToCart,
    addToWishlist,
  } = useContext(StoreContext);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);

        // Fetch related products from the same category
        fetch(
          `https://dummyjson.com/products/category/${data.category}`
        )
          .then((res) => res.json())
          .then((relatedData) => {
            const filtered = relatedData.products.filter(
              (item) => item.id !== data.id
            );

            setRelatedProducts(filtered);
          });
      });
  }, [id]);

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details">
      {/* Product Details */}
      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <div>
        <h1>{product.title}</h1>

        <p>{product.description}</p>

        <h2>₹ {(product.price * 85).toFixed(0)}</h2>

        <p>⭐ {product.rating}</p>

        <div className="button-group">
  <button
    className="cart-btn"
    onClick={() => addToCart(product)}
  >
    🛒 Add to Cart
  </button>

  <button
    className="wishlist-btn"
    onClick={() => addToWishlist(product)}
  >
    ❤️ Add to Wishlist
  </button>
</div>
      </div>

      {/* Related Products */}
      <div className="related-section">
        <h2 className="related-title">
          Related Products
        </h2>

        <div className="related-products">
          {relatedProducts.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="related-card"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
              />

              <h4>{item.title}</h4>

              <p>₹ {(item.price * 85).toFixed(0)}</p>

              <p>⭐ {item.rating}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;