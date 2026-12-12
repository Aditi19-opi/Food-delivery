import React, { useContext, useEffect } from "react";
import "./DishModal.css";
import { assets } from "../../assets/frontend_assets/assets";
import { StoreContext } from "../context/StoreContext";
import { Link } from "react-router-dom";
import { resolveDishImage } from "../../utils/dishHelpers";
import {
  FiArrowRight,
  FiClock,
  FiExternalLink,
  FiHeart,
  FiMinus,
  FiPlus,
  FiShield,
  FiX,
} from "react-icons/fi";

const DishModal = ({ dish, onClose }) => {
  const { cartItem, addToCart, removeFromCart, url, isFavorite, toggleFavorite } =
    useContext(StoreContext);

  useEffect(() => {
    if (!dish) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  const quantity = cartItem[dish._id] || 0;
  const favorited = isFavorite(dish._id);
  const imgSrc = resolveDishImage(dish.image, url);

  return (
    <div
      className="dish-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="dish-modal-card">
        <button
          type="button"
          className="dish-modal-close"
          onClick={onClose}
          aria-label="Close dish details"
        >
          <FiX />
        </button>

        <div className="dish-modal-media">
          <img
            src={imgSrc}
            alt={dish.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = assets.logo;
            }}
          />
          {dish.category && (
            <span className="dish-modal-category">{dish.category}</span>
          )}
          <button
            type="button"
            className={`dish-modal-fav ${favorited ? "is-saved" : ""}`}
            onClick={() => toggleFavorite(dish._id)}
            aria-pressed={favorited}
            aria-label={favorited ? "Remove from favorites" : "Save to favorites"}
          >
            <FiHeart />
          </button>
        </div>

        <div className="dish-modal-body">
          <div className="dish-modal-top">
            <h2 id="dish-modal-title">{dish.name}</h2>
            <span className="dish-modal-price tabular-nums">${dish.price}</span>
          </div>

          <div className="dish-modal-rating">
            <img src={assets.rating_starts} alt="Customer rating" />
            <span>Kitchen Favorite</span>
          </div>

          <p className="dish-modal-desc">{dish.description}</p>

          <div className="dish-modal-highlights">
            <div className="dish-highlight-pill">
              <FiClock />
              <span>Prepared fresh on order</span>
            </div>
            <div className="dish-highlight-pill">
              <FiShield />
              <span>Instant basket sync</span>
            </div>
            <Link
              to={`/dish/${dish._id}`}
              className="dish-modal-detail-link"
              onClick={onClose}
            >
              <span>Full dish page</span>
              <FiExternalLink />
            </Link>
          </div>

          <div className="dish-modal-actions">
            {quantity === 0 ? (
              <button
                type="button"
                className="dish-modal-add-btn"
                onClick={() => addToCart(dish._id)}
              >
                <FiPlus />
                <span>Add to Basket • ${dish.price}</span>
              </button>
            ) : (
              <div className="dish-modal-stepper-row">
                <div className="dish-modal-stepper">
                  <button
                    type="button"
                    onClick={() => removeFromCart(dish._id)}
                    aria-label="Decrease quantity"
                  >
                    <FiMinus />
                  </button>
                  <span className="tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => addToCart(dish._id)}
                    aria-label="Increase quantity"
                  >
                    <FiPlus />
                  </button>
                </div>

                <Link
                  to="/cart"
                  className="dish-modal-cart-link"
                  onClick={onClose}
                >
                  <span className="tabular-nums">
                    View Basket (${dish.price * quantity})
                  </span>
                  <FiArrowRight />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishModal;
