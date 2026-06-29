import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <div className="hero">
    <h1>Welcome to MegaMart</h1>

    <p>
        One Store • Endless Choices
    </p>

    
</div>

      <SearchBar
        search={search}
        setSearch={setSearch}
        placeholder="Search Fashion, Electronics, Beauty, Home & More..."
      />

      <div className="grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
    
  );
  
  <footer className="footer">

<h2>MegaMart</h2>

<p>
Fashion • Electronics • Beauty • Home • Grocery
</p>

<p>
© 2026 MegaMart. All Rights Reserved.
</p>

</footer>
}

export default Home;