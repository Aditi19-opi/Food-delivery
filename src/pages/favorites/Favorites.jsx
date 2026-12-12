import React, { useContext, useMemo, useState } from "react";
import "./favorites.css";
import { StoreContext } from "../../components/context/StoreContext";
import FoodItem from "../../components/fooditem/FoodItem";
import DishModal from "../../components/fooditem/DishModal";
import { EmptyState } from "../../components/ui/Reveal";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiHeart,
  FiShoppingBag,
  FiTrash2,
} from "react-icons/fi";

const Favorites = () => {
  const {
    food_list,
    favorites,
    toggleFavorite,
    addToCart,
    cartItem,
  } = useContext(StoreContext);

  const [selectedDish, setSelectedDish] = useState(null);

  const savedDishes = useMemo(
    () => food_list.filter((item) => favorites.includes(item._id)),
    [food_list, favorites]
  );

  const totalSavedValue = useMemo(
    () => savedDishes.reduce((sum, item) => sum + Number(item.price || 0), 0),
    [savedDishes]
  );

  const addAllToBasket = () => {
    savedDishes.forEach((dish) => {
      if (!cartItem[dish._id]) {
        addToCart(dish._id);
      }
    });
  };

  const clearAllSaved = () => {
    favorites.forEach((id) => toggleFavorite(id));
  };

  return (
    <div className="favorites-page">
      <div className="ui-page-hero">
        <div>
          <span className="ui-section-eyebrow">Your Shortlist</span>
          <h1>Saved Dishes</h1>
          <p>
            Quickly revisit the dishes you bookmarked, inspect details, or add
            your favorites straight to your basket.
          </p>
        </div>

        <div className="favorites-hero-actions">
          {savedDishes.length > 0 && (
            <>
              <button
                type="button"
                className="favorites-add-all-btn"
                onClick={addAllToBasket}
              >
                <FiShoppingBag />
                <span>Add Missing to Basket</span>
              </button>
              <button
                type="button"
                className="favorites-clear-btn"
                onClick={clearAllSaved}
              >
                <FiTrash2 />
                <span>Clear All</span>
              </button>
            </>
          )}
        </div>
      </div>

      {savedDishes.length > 0 && (
        <div className="favorites-stats-bar">
          <div className="fav-stat-pill">
            <span>Saved Dishes</span>
            <strong className="tabular-nums">{savedDishes.length}</strong>
          </div>
          <div className="fav-stat-pill">
            <span>Combined Menu Value</span>
            <strong className="tabular-nums">${totalSavedValue}</strong>
          </div>
          <Link to="/menu" className="fav-browse-link">
            <span>Discover More Dishes</span>
            <FiArrowRight />
          </Link>
        </div>
      )}

      {savedDishes.length === 0 ? (
        <EmptyState
          icon={<FiHeart />}
          title="No saved dishes yet"
          description="Tap the heart icon on any dish card across the menu to build your personal favorites list."
          action={
            <Link to="/menu" className="ui-btn-primary">
              <span>Explore Menu</span>
              <FiArrowRight />
            </Link>
          }
        />
      ) : (
        <div className="favorites-grid">
          {savedDishes.map((item, idx) => (
            <FoodItem
              key={item._id}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
              category={item.category}
              index={idx}
              onSelect={() => setSelectedDish(item)}
            />
          ))}
        </div>
      )}

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </div>
  );
};

export default Favorites;
