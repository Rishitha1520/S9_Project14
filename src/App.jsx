import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const [minInput, setMinInput] = useState("");
  const [maxInput, setMaxInput] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      });
  }, []);

  const applyFilter = () => {
    setMinPrice(minInput);
    setMaxPrice(maxInput);
  };

  const filteredProducts = products.filter((prod) => {
    return (
      (minPrice === "" || prod.price >= minPrice) &&
      (maxPrice === "" || prod.price <= maxPrice)
    );
  });

  // 🛒 Add to Cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // ❤️ Wishlist
  const addToWishlist = (product) => {
    setWishlist([...wishlist, product]);
  };

  return (
    <>
      <h2>Our Products</h2>

      {/* Cart & Wishlist Count */}
      <div className="top-bar">
        🛒 Cart: {cart.length} | ❤️ Wishlist: {wishlist.length}
      </div>

      {/* Filter */}
      <div className="filter-form">
        <input
          type="number"
          placeholder="Min Price"
          value={minInput}
          onChange={(e) => setMinInput(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max Price"
          value={maxInput}
          onChange={(e) => setMaxInput(e.target.value)}
        />
        <button className="filter-btn" onClick={applyFilter}>
          Apply Filter
        </button>
      </div>

      {/* Products */}
      <div className="product-container">
        {filteredProducts.map((prod) => (
          <div className="product-card" key={prod.id}>
            <img
              src={prod.thumbnail}
              alt={prod.title}
              onClick={() => window.open(prod.thumbnail, "_blank")}
            />

            <h3>{prod.title}</h3>
            <p className="desc">{prod.description}</p>

            <p className="price">₹ {prod.price * 80}</p>
            <p className="rating">⭐ {prod.rating}</p>

            {/* Buttons */}
            <div className="btn-group">
              <button onClick={() => addToCart(prod)}>Add to Cart</button>
              <button onClick={() => addToWishlist(prod)}>
                ❤️ Wishlist
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
