import React, { useContext, useMemo, useState } from "react";
import "./dish.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import { StoreContext } from "../../components/context/StoreContext";
import { assets } from "../../assets/frontend_assets/assets";
import { getDishDetailsMeta, resolveDishImage } from "../../utils/dishHelpers";
import FoodItem from "../../components/fooditem/FoodItem";
import DishModal from "../../components/fooditem/DishModal";
import { EmptyState, FoodGridSkeleton } from "../../components/ui/Reveal";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiClock,
  FiCompass,
  FiHeart,
  FiMinus,
  FiPackage,
  FiPlus,
  FiShield,
  FiZap,
} from "react-icons/fi";

const DishDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    food_list,
    cartItem,
    addToCart,
    removeFromCart,
    url,
    isFavorite,
    toggleFavorite,
  } = useContext(StoreContext);

  const [quickViewDish, setQuickViewDish] = useState(null);

  const dish = useMemo(
    () => food_list.find((item) => item._id === id),
    [food_list, id]
  );

  const relatedDishes = useMemo(() => {
    if (!dish) return [];
    return food_list
      .filter((item) => item._id !== dish._id && item.category === dish.category)
      .slice(0, 4);
  }, [food_list, dish]);

  if (food_list.length === 0) {
    return (
      <div className="dish-detail-page">
        <FoodGridSkeleton count={4} />
      </div>
    );
  }

  if (!dish) {
    return (
      <div className="dish-detail-page">
        <EmptyState
          icon={<FiCompass />}
          title="Dish not found"
          description="This menu item may have been removed or the link is no longer valid."
          action={
            <Link to="/menu" className="ui-btn-primary">
              <span>Browse Full Menu</span>
              <FiArrowRight />
            </Link>
          }
        />
      </div>
    );
  }

  const quantity = cartItem[dish._id] || 0;
  const favorited = isFavorite(dish._id);
  const meta = getDishDetailsMeta(dish);
  const imgSrc = resolveDishImage(dish.image, url);

  return (
    <div className="dish-detail-page">
      <nav className="dish-breadcrumb" aria-label="Breadcrumb">
        <button
          type="button"
          className="dish-back-btn"
          onClick={() => navigate(-1)}
        >
          <FiArrowLeft />
          <span>Back</span>
        </button>
        <span className="crumb-sep">/</span>
        <Link to="/menu">Menu</Link>
        {dish.category && (
          <>
            <span className="crumb-sep">/</span>
            <Link to={`/menu/${encodeURIComponent(dish.category)}`}>
              {dish.category}
            </Link>
          </>
        )}
        <span className="crumb-sep">/</span>
        <span className="crumb-current">{dish.name}</span>
      </nav>

      <section className="dish-detail-card">
        <div className="dish-detail-media">
          <img
            src={imgSrc}
            alt={dish.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = assets.logo;
            }}
          />
          {dish.category && (
            <Link
              to={`/menu/${encodeURIComponent(dish.category)}`}
              className="dish-detail-category"
            >
              {dish.category}
            </Link>
          )}
          <button
            type="button"
            className={`dish-detail-fav ${favorited ? "is-saved" : ""}`}
            onClick={() => toggleFavorite(dish._id)}
            aria-pressed={favorited}
            aria-label={favorited ? "Remove from saved dishes" : "Save dish"}
          >
            <FiHeart />
          </button>
        </div>

        <div className="dish-detail-info">
          <div className="dish-detail-header">
            <span className="dish-dietary-pill">{meta.dietary}</span>
            <div className="dish-detail-rating">
              <img src={assets.rating_starts} alt="Customer rating" />
              <span>Kitchen Favorite</span>
            </div>
          </div>

          <h1>{dish.name}</h1>
          <p className="dish-detail-price tabular-nums">${dish.price}</p>
          <p className="dish-detail-desc">{dish.description}</p>

          <div className="dish-specs-grid">
            <div className="dish-spec-box">
              <FiClock />
              <div>
                <span>Prep Time</span>
                <strong>{meta.prepTime}</strong>
              </div>
            </div>
            <div className="dish-spec-box">
              <FiZap />
              <div>
                <span>Energy</span>
                <strong>{meta.calories}</strong>
              </div>
            </div>
            <div className="dish-spec-box">
              <FiPackage />
              <div>
                <span>Portion</span>
                <strong>{meta.serving}</strong>
              </div>
            </div>
          </div>

          <ul className="dish-kitchen-notes">
            {meta.highlights.map((note) => (
              <li key={note}>
                <FiCheck />
                <span>{note}</span>
              </li>
            ))}
            <li>
              <FiShield />
              <span>Instant basket sync &amp; encrypted Stripe checkout</span>
            </li>
          </ul>

          <div className="dish-detail-actions">
            {quantity === 0 ? (
              <button
                type="button"
                className="dish-primary-add-btn"
                onClick={() => addToCart(dish._id)}
              >
                <FiPlus />
                <span>Add to Basket • ${dish.price}</span>
              </button>
            ) : (
              <div className="dish-detail-stepper-row">
                <div className="dish-detail-stepper">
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

                <Link to="/cart" className="dish-go-cart-btn">
                  <span className="tabular-nums">
                    Go to Basket (${dish.price * quantity})
                  </span>
                  <FiArrowRight />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {relatedDishes.length > 0 && (
        <section className="dish-related-section">
          <div className="dish-related-header">
            <div>
              <span className="ui-section-eyebrow">Pair With Your Meal</span>
              <h2>More in {dish.category}</h2>
            </div>
            <Link
              to={`/menu/${encodeURIComponent(dish.category)}`}
              className="dish-related-link"
            >
              <span>View All {dish.category}</span>
              <FiArrowRight />
            </Link>
          </div>

          <div className="dish-related-grid">
            {relatedDishes.map((item, idx) => (
              <FoodItem
                key={item._id}
                id={item._id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
                category={item.category}
                index={idx}
                onSelect={() => setQuickViewDish(item)}
              />
            ))}
          </div>
        </section>
      )}

      <DishModal
        dish={quickViewDish}
        onClose={() => setQuickViewDish(null)}
      />
    </div>
  );
};

export default DishDetail;
