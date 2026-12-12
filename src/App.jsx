import { Link, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import Menu from "./pages/menu/Menu";
import Favorites from "./pages/favorites/Favorites";
import DishDetail from "./pages/dish/DishDetail";
import MobileApp from "./pages/mobileapp/MobileApp";
import Contact from "./pages/contact/Contact";
import Cart from "./pages/cart/Cart";
import PlaceOrder from "./pages/placeorder/PlaceOrder";
import Footerd from "./components/footer/Footerd";
import { useEffect, useState } from "react";
import LoginPopup from "./components/loginpop/LoginPopup";
import Verify from "./pages/verify/Verify";
import Order from "./pages/myorder/Order";
import { EmptyState } from "./components/ui/Reveal";
import { FiCompass } from "react-icons/fi";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
};

function App() {
  const [showLogin, setshowLogin] = useState(false);

  return (
    <>
      <ScrollToTop />
      {showLogin ? <LoginPopup setshowLogin={setshowLogin} /> : <></>}
      <div className="app">
        <Navbar setshowLogin={setshowLogin} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu/:category" element={<Menu />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/dish/:id" element={<DishDetail />} />
          <Route path="/mobile-app" element={<MobileApp />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/myorders" element={<Order />} />
          <Route
            path="*"
            element={
              <div style={{ padding: "56px 0" }}>
                <EmptyState
                  icon={<FiCompass />}
                  title="Page not found"
                  description="The page you requested does not exist or may have moved."
                  action={
                    <Link to="/" className="ui-btn-primary">
                      Return to Menu
                    </Link>
                  }
                />
              </div>
            }
          />
        </Routes>
      </div>
      <Footerd />
    </>
  );
}

export default App;
