import { Route, Routes } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import Cart from "./pages/cart/Cart";
import PlaceOrder from "./pages/placeorder/PlaceOrder";
import Footerd from "./components/footer/Footerd";
import { useState } from "react";
import LoginPopup from "./components/loginpop/LoginPopup";
import Verify from "./pages/verify/Verify";
import Order from "./pages/myorder/Order";

function App() {
  const [showLogin, setshowLogin] = useState(false);

  return (
    <>
      {showLogin ? <LoginPopup setshowLogin={setshowLogin} /> : <></>}
      <div className="app">
        <Navbar setshowLogin={setshowLogin} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/myorders" element={<Order />} />
        </Routes>
      </div>
      <Footerd />
    </>
  );
}

export default App;
