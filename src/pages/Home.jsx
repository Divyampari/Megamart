import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [selectedSubcategory, setSelectedSubcategory] =
    useState("All");

  const [openCategory, setOpenCategory] =
    useState(null);

  useEffect(() => {

    fetch(
      "https://dummyjson.com/products?limit=4000"
    )
      .then((res) => res.json())
      .then((data) =>
        setProducts(data.products)
      )
      .catch((error) =>
        console.error(
          "Error fetching products:",
          error
        )
      );

  }, []);

  const categories = {

    Fashion: {
      icon: "👕",

      subcategories: {
        Men: [
          "mens-shirts",
          "mens-shoes",
          "mens-watches",
        ],

        Women: [
          "womens-dresses",
          "womens-shoes",
          "womens-watches",
          "tops",
        ],

        Shoes: [
          "mens-shoes",
          "womens-shoes",
        ],

        Accessories: [
          "sunglasses",
          "mens-watches",
          "womens-watches",
        ],
      },
    },


    Electronics: {
      icon: "💻",

      subcategories: {

        Smartphones: [
          "smartphones",
        ],

        Laptops: [
          "laptops",
        ],

        Tablets: [
          "tablets",
        ],

        Accessories: [
          "mobile-accessories",
        ],
      },
    },


    Beauty: {
      icon: "💄",

      subcategories: {

        Skincare: [
          "skin-care",
        ],

        Fragrances: [
          "fragrances",
        ],

        Makeup: [
          "beauty",
        ],
      },
    },


    Home: {
      icon: "🏠",

      subcategories: {

        Furniture: [
          "furniture",
        ],

        Decoration: [
          "home-decoration",
        ],

        Kitchen: [
          "kitchen-accessories",
        ],
      },
    },


    Groceries: {
      icon: "🍎",

      subcategories: {

        Vegetables: [
          "groceries",
        ],

        Fruits: [
          "groceries",
        ],

        Snacks: [
          "groceries",
        ],

        Beverages: [
          "groceries",
        ],

        "Pet / Animal Food": [
          "groceries",
        ],
      },
    },


    Accessories: {
      icon: "⌚",

      subcategories: {

        Watches: [
          "mens-watches",
          "womens-watches",
        ],

        Sunglasses: [
          "sunglasses",
        ],

        "Mobile Accessories": [
          "mobile-accessories",
        ],
      },
    },

  };

  const handleCategoryClick = (
    category
  ) => {

    setSelectedCategory(category);

    setSelectedSubcategory("All");

    setSearch("");

    setOpenCategory(
      openCategory === category
        ? null
        : category
    );

  };

  const handleSubcategoryClick = (
    category,
    subcategory
  ) => {

    setSelectedCategory(category);

    setSelectedSubcategory(
      subcategory
    );

    setSearch("");

  };

  const filteredProducts =
    products.filter((product) => {

      const searchMatch =
        product.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );


      let categoryMatch = true;


      if (
        selectedCategory !== "All"
      ) {

        const categoryData =
          categories[
            selectedCategory
          ];


        if (
          selectedSubcategory !==
          "All"
        ) {

          const allowedCategories =
            categoryData
              ?.subcategories[
                selectedSubcategory
              ] || [];

          categoryMatch =
            allowedCategories.includes(
              product.category
            );

        } else {

          const allSubcategories =
            Object.values(
              categoryData
                ?.subcategories || {}
            ).flat();

          categoryMatch =
            allSubcategories.includes(
              product.category
            );

        }

      }


      return (
        searchMatch &&
        categoryMatch
      );

    });


  return (

    <div className="home-page">


      <section className="hero">

        <div className="hero-content">

          <h1>
            🛍️ Welcome to MegaMart
          </h1>

          <h2>
            Everything You Need,
            All in One Place.
          </h2>

          <p>
            Discover amazing deals on
            Fashion, Electronics,
            Beauty, Home Essentials
            and much more.
          </p>

          <button
            className="shop-btn"
            onClick={() => {

              setSelectedCategory(
                "All"
              );

              setSelectedSubcategory(
                "All"
              );

              document
                .getElementById(
                  "products"
                )
                ?.scrollIntoView({
                  behavior: "smooth",
                });

            }}
          >
            Shop Now →
          </button>

        </div>

      </section>



      {/* =================================================
          SHOP AREA
      ================================================= */}

      <div className="shop-layout">


        {/* =================================================
            SIDEBAR
        ================================================= */}

        <aside className="category-sidebar">

          <h2>
            🛍️ Categories
          </h2>


          {/* ALL */}

          <button
            className={
              selectedCategory ===
                "All"
                ? "category-side-btn active"
                : "category-side-btn"
            }

            onClick={() => {

              setSelectedCategory(
                "All"
              );

              setSelectedSubcategory(
                "All"
              );

              setSearch("");

            }}
          >
            🏪 All Products
          </button>



          {/* CATEGORIES */}

          {Object.entries(
            categories
          ).map(
            ([category, data]) => (

              <div
                className="category-dropdown"
                key={category}
              >

                <button
                  className={
                    selectedCategory ===
                    category
                      ? "category-side-btn active category-parent"
                      : "category-side-btn category-parent"
                  }

                  onClick={() =>
                    handleCategoryClick(
                      category
                    )
                  }
                >

                  <span>
                    {data.icon}{" "}
                    {category}
                  </span>

                  <span className="arrow">

                    {openCategory ===
                    category
                      ? "▲"
                      : "▼"}

                  </span>

                </button>


                {/* SUBCATEGORIES */}

                {openCategory ===
                  category && (

                  <div className="subcategory-list">

                    <button
                      className={
                        selectedSubcategory ===
                        "All"
                          ? "subcategory-btn selected"
                          : "subcategory-btn"
                      }

                      onClick={() =>
                        handleSubcategoryClick(
                          category,
                          "All"
                        )
                      }
                    >
                      All {category}
                    </button>


                    {Object.keys(
                      data.subcategories
                    ).map(
                      (subcategory) => (

                        <button
                          key={
                            subcategory
                          }

                          className={
                            selectedSubcategory ===
                            subcategory
                              ? "subcategory-btn selected"
                              : "subcategory-btn"
                          }

                          onClick={() =>
                            handleSubcategoryClick(
                              category,
                              subcategory
                            )
                          }
                        >

                          {subcategory}

                        </button>

                      )
                    )}

                  </div>

                )}

              </div>

            )
          )}

        </aside>



        {/* =================================================
            PRODUCTS
        ================================================= */}

        <main className="products-area">


          {/* SEARCH */}

          <div className="search-wrapper">

            <SearchBar
              search={search}
              setSearch={setSearch}
              placeholder="🔎 Search products..."
            />

          </div>



          {/* HEADING */}

          <div className="products-heading">

            <div>

              <h2>

                {selectedSubcategory !==
                "All"
                  ? `🛍️ ${selectedSubcategory}`
                  : selectedCategory ===
                    "All"
                  ? "⭐ Featured Products"
                  : `${categories[selectedCategory]?.icon} ${selectedCategory}`}

              </h2>

              <p>
                {filteredProducts.length}{" "}
                products found
              </p>

            </div>

          </div>



          {/* PRODUCT GRID */}

          <section
            id="products"
            className="products-section"
          >

            {filteredProducts.length >
            0 ? (

              <div className="grid">

                {filteredProducts.map(
                  (product) => (

                    <ProductCard
                      key={product.id}
                      product={product}
                    />

                  )
                )}

              </div>

            ) : (

              <div className="no-products">

                <div>
                  🔍
                </div>

                <h2>
                  No products found
                </h2>

                <p>
                  Try another search
                  or category.
                </p>

                <button
                  onClick={() => {

                    setSearch("");

                    setSelectedCategory(
                      "All"
                    );

                    setSelectedSubcategory(
                      "All"
                    );

                  }}
                >
                  View All Products
                </button>

              </div>

            )}

          </section>

        </main>

      </div>

{/* =================================================
    WHY SHOP WITH MEGAMART
================================================= */}

<section className="why-us">

  <div className="why-header">

    <span className="why-badge">
      ✨ WHY MEGAMART?
    </span>

    <h2>
      Why Shop With MegaMart?
    </h2>

    <p>
      We make online shopping simple, secure,
      and enjoyable from start to finish.
    </p>

  </div>


  <div className="why-grid">

    <div className="why-card">

      <div className="why-icon">
        🚚
      </div>

      <div className="why-content">

        <h3>
          Free & Fast Delivery
        </h3>

        <p>
          Get your favorite products delivered
          quickly and conveniently to your doorstep.
        </p>

        <span className="why-highlight">
          On thousands of products
        </span>

      </div>

    </div>


    <div className="why-card">

      <div className="why-icon">
        🔒
      </div>

      <div className="why-content">

        <h3>
          Secure Payments
        </h3>

        <p>
          Shop confidently with safe and secure
          payment options designed to protect you.
        </p>

        <span className="why-highlight">
          100% secure checkout
        </span>

      </div>

    </div>


    <div className="why-card">

      <div className="why-icon">
        💰
      </div>

      <div className="why-content">

        <h3>
          Best Prices
        </h3>

        <p>
          Discover amazing deals and great value
          across all your favorite categories.
        </p>

        <span className="why-highlight">
          Deals every day
        </span>

      </div>

    </div>


    <div className="why-card">

      <div className="why-icon">
        ↩️
      </div>

      <div className="why-content">

        <h3>
          Easy Returns
        </h3>

        <p>
          Changed your mind? Return eligible products
          easily with our hassle-free return process.
        </p>

        <span className="why-highlight">
          7-day easy returns
        </span>

      </div>

    </div>

  </div>


  <div className="why-bottom">

    <div>
      <strong>10K+</strong>
      <span>Products</span>
    </div>

    <div>
      <strong>5K+</strong>
      <span>Happy Customers</span>
    </div>

    <div>
      <strong>24/7</strong>
      <span>Customer Support</span>
    </div>

    <div>
      <strong>100%</strong>
      <span>Secure Shopping</span>
    </div>

  </div>

</section>

      {/* =================================================
          FOOTER
      ================================================= */}

      <footer className="footer">

        <h2>
          MegaMart
        </h2>

        <p>
          Fashion • Electronics •
          Beauty • Home • Grocery
        </p>

        <p>
          © 2026 MegaMart.
          All Rights Reserved.
        </p>

      </footer>

    </div>

  );
}

export default Home;