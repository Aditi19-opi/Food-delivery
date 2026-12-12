import React, { useContext } from "react";
import "./menu.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import Explore from "../../components/menu/Explore";
import FoodDisplay from "../../components/display/FoodDisplay";
import { StoreContext } from "../../components/context/StoreContext";
import { FiHeart, FiShoppingBag } from "react-icons/fi";

const Menu = () => {
  const { category: paramCategory } = useParams();
  const navigate = useNavigate();
  const { favorites, cartItem } = useContext(StoreContext);

  const activeCategory = paramCategory ? decodeURIComponent(paramCategory) : "All";

  const handleSetCategory = (next) => {
    const resolved =
      typeof next === "function" ? next(activeCategory) : next;
    if (!resolved || resolved === "All") {
      navigate("/menu");
    } else {
      navigate(`/menu/${encodeURIComponent(resolved)}`);
    }
  };

  const totalItems = Object.values(cartItem || {}).reduce(
    (sum, qty) => sum + (qty > 0 ? qty : 0),
    0
  );

  return (
    <div className="menu-page">
      <div className="ui-page-hero">
        <div>
          <span className="ui-section-eyebrow">Kitchen Catalog</span>
          <h1>
            {activeCategory === "All"
              ? "Full Kitchen Menu"
              : `${activeCategory} Menu`}
          </h1>
          <p>
            Browse every freshly prepared dish by cuisine category, filter by
            price, or open any dish for full preparation details.
          </p>
        </div>

        <div className="menu-hero-actions">
          <Link to="/favorites" className="menu-hero-pill">
            <FiHeart />
            <span>Saved ({favorites.length})</span>
          </Link>
          <Link to="/cart" className="menu-hero-pill accent">
            <FiShoppingBag />
            <span>Basket ({totalItems})</span>
          </Link>
        </div>
      </div>

      <Explore category={activeCategory} setcategory={handleSetCategory} />
      <FoodDisplay category={activeCategory} />
    </div>
  );
};

export default Menu;
