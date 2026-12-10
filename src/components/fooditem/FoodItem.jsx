import React, { useContext } from "react";
import "./fooditem.css";
import { assets } from "../../assets/frontend_assets/assets";
import { StoreContext } from "../context/StoreContext";
import { FiEye, FiHeart, FiMinus, FiPlus } from "react-icons/fi";

const FoodItem = ({
  id,
  name,
  price,
  description,
  image,
  category,
  index = 0,
  onSelect,
}) => {
  const {
    cartItem,
    addToCart,
    removeFromCart,
    url,
    isFavorite,
    toggleFavorite,
  } = useContext(StoreContext);
  const quantity = cartItem[id] || 0;
  const favorited = isFavorite(id);

  const imgSrc = (() => {
    if (!image) return assets.logo;
    if (
      typeof image === "string" &&
      (image.startsWith("http") || image.startsWith("/"))
    ) {
      return image;
    }
    return `${url}/images/${image}`;
  })();

  return (
    <article
      className={`food-item ${quantity > 0 ? "in-cart" : ""} ${
        onSelect ? "is-clickable" : ""
      }`}
      style={{ "--stagger": `${Math.min(index, 11) * 45}ms` }}
      onClick={() => onSelect && onSelect()}
    >
      <div className="food-item-img-container">
        <img
          className="food-item-img"
          src={imgSrc}
          alt={name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = assets.logo;
          }}
        />
        {category && <span className="food-category-chip">{category}</span>}

        <button
          type="button"
          className={`fav-heart-btn ${favorited ? "is-saved" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(id);
          }}
          aria-pressed={favorited}
          aria-label={favorited ? `Remove ${name} from saved` : `Save ${name}`}
          title={favorited ? "Saved to favorites" : "Save to favorites"}
        >
          <FiHeart />
        </button>

        {onSelect && (
          <span className="quick-view-hint" aria-hidden="true">
            <FiEye /> Quick View
          </span>
        )}

        {!quantity ? (
          <button
            type="button"
            className="add-pill-btn"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(id);
            }}
            aria-label={`Add ${name} to cart`}
          >
            <FiPlus />
            <span>Add</span>
          </button>
        ) : (
          <div
            className="food-item-counter"
            aria-label={`Quantity of ${name}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="counter-btn remove"
              onClick={() => removeFromCart(id)}
              aria-label={`Remove one ${name}`}
            >
              <FiMinus />
            </button>
            <span className="counter-qty tabular-nums">{quantity}</span>
            <button
              type="button"
              className="counter-btn add"
              onClick={() => addToCart(id)}
              aria-label={`Add one more ${name}`}
            >
              <FiPlus />
            </button>
          </div>
        )}
      </div>

      <div className="food-item-info">
        <div className="food-item-header">
          <h3 className="food-item-title">{name}</h3>
          <span className="food-item-price tabular-nums">${price}</span>
        </div>
        <p className="food-item-desc">{description}</p>
        <div className="food-item-meta">
          <img
            src={assets.rating_starts}
            alt="Customer rating"
            className="food-rating-img"
          />
          {quantity > 0 ? (
            <span className="in-cart-indicator">In basket • {quantity}</span>
          ) : (
            favorited && <span className="saved-indicator">Saved</span>
          )}
        </div>
      </div>
    </article>
  );
};

export default FoodItem;
