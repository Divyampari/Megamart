import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { useContext } from "react";
import { StoreContext } from "./context/StoreContext";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductDetails from "./pages/ProductDetails";
import OrderHistory from "./pages/OrderHistory";
import Checkout from "./pages/Checkout";

function App() {

  const { darkMode } = useContext(StoreContext);

  return (
    <BrowserRouter>

      <div className={darkMode ? "dark" : ""}>

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;