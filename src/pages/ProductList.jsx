import { useState, useMemo } from "react";
import { IoMoonSharp, IoSunnySharp } from "react-icons/io5";
import Snowfall from "react-snowfall";
import { useTheme } from "../context/ThemeContext";
import "../App.css";

const ProductList = () => {
  const { darkMode, toggleTheme } = useTheme();

  const [products] = useState([
    { id: 1, name: "Laptop", price: 40000, category: "Electronics" },
    { id: 2, name: "Mouse", price: 1200, category: "Electronics" },
    { id: 3, name: "Keyboard", price: 2000, category: "Electronics" },
    { id: 4, name: "Monitor", price: 7000, category: "Electronics" },
    { id: 5, name: "CPU", price: 60000, category: "Electronics" },
  ]);

  const [filter, setFilter] = useState("");

  const expensiveFilterProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [filter, products]);

  return (
    <div className={`app-container ${darkMode ? "dark" : "light"}`}>
      {darkMode ? (
        <IoSunnySharp className="icon" onClick={toggleTheme} />
      ) : (
        <IoMoonSharp className="icon" onClick={toggleTheme} />
      )}

      <Snowfall
        color="white"
        snowflakeCount={200}
        style={{
          position: "fixed",
          width: "100%",
          height: "100%",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <div className="product-wrapper">
        <h2 className="product-heading">Product List</h2>

        <input
          className="product-search"
          type="text"
          placeholder="Search products..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />

        <div className="product-list">
          {expensiveFilterProducts.map((product) => (
            <div className="product-row" key={product.id}>
              <div className="product-left">
                <span className="product-name">{product.name}</span>
                <span className="product-category">{product.category}</span>
              </div>

              <span className="product-price">₹{product.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
