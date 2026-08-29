import { Link } from "react-router-dom";
import {
  useContext,
} from "react";
import {
  StoreContext,
} from "../context/StoreContext";

function Navbar() {
  const {
    cart,
    wishlist,
    darkMode,
    setDarkMode,
  } = useContext(StoreContext);
const currentUser = JSON.parse(
  localStorage.getItem("currentUser")
);


  
  return (
    <nav className="navbar">
      <h2>
          <img
  src="/Megamart logo.png"
  alt="MegaMart"
  className="navbar-logo"
/>
      </h2>
    
      <div>
        <Link to="/">Home</Link>

        <Link to="/wishlist">
          ❤️ {wishlist.length}
        </Link>

        <Link to="/cart">
          🛒 {cart.length}
        </Link>

        <Link to="/orders">
          Orders
        </Link>

        {
  currentUser ? (
    <>
      <span className="user-name">
        👤 Hi, {currentUser.name}
      </span>

      <button
        onClick={() => {
          localStorage.removeItem(
            "currentUser"
          );
          window.location.reload();
        }}
      >
        Logout
      </button>
    </>
  ) : (
    <Link to="/login">Login</Link>
  )
}
 <button
        onClick={() =>
          setDarkMode(!darkMode)
        }
      >
        {darkMode ? "☀️" : "🌙"}
      </button>
        
      </div>
    </nav>
  );
}

export default Navbar;