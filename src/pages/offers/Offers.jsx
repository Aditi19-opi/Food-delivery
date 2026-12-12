import React, { useContext, useMemo, useState } from "react";
import "./offers.css";
import { StoreContext } from "../../components/context/StoreContext";
import { resolveDishImage } from "../../utils/dishHelpers";
import { assets } from "../../assets/frontend_assets/assets";
import FoodItem from "../../components/fooditem/FoodItem";
import DishModal from "../../components/fooditem/DishModal";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheck,
  FiClock,
  FiCopy,
  FiGift,
  FiPercent,
  FiPlus,
  FiShield,
  FiTag,
  FiZap,
} from "react-icons/fi";

const BUNDLE_TEMPLATES = [
  {
    id: "fresh-duo",
    badge: "Lunch Favorite",
    title: "Fresh Salad & Roll Duo",
    subtitle: "Crisp greens paired with a warm hand-rolled wrap for midday energy.",
    categories: ["Salad", "Rolls"],
    savings: "Save $10 with FREE12",
  },
  {
    id: "comfort-feast",
    badge: "Dinner Table",
    title: "Artisan Pasta & Wok Pair",
    subtitle: "Al dente pasta and smoky wok-seared noodles built for sharing.",
    categories: ["Pasta", "Noodles"],
    savings: "Chef Recommended",
  },
  {
    id: "sweet-finish",
    badge: "Treat Bundle",
    title: "Savory Bite & Dessert",
    subtitle: "Toasted sourdough sandwich followed by a small-batch sweet finish.",
    categories: ["Sandwich", "Cake"],
    savings: "Fresh Daily Bake",
  },
];

const Offers = () => {
  const { food_list, addToCart, url } = useContext(StoreContext);
  const [copiedCode, setCopiedCode] = useState(false);
  const [addedBundleId, setAddedBundleId] = useState("");
  const [selectedDish, setSelectedDish] = useState(null);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard?.writeText("FREE12");
    } catch {
      // Fallback visual feedback even if clipboard permission is unavailable
    }
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  const bundles = useMemo(() => {
    return BUNDLE_TEMPLATES.map((tpl) => {
      const items = tpl.categories
        .map((cat) => food_list.find((dish) => dish.category === cat))
        .filter(Boolean);
      const total = items.reduce((sum, d) => sum + Number(d.price || 0), 0);
      return { ...tpl, items, total };
    }).filter((b) => b.items.length > 0);
  }, [food_list]);

  const valuePicks = useMemo(() => {
    return [...food_list]
      .filter((item) => Number(item.price || 0) <= 16)
      .slice(0, 4);
  }, [food_list]);

  const handleAddBundle = (bundle) => {
    bundle.items.forEach((dish) => addToCart(dish._id));
    setAddedBundleId(bundle.id);
    setTimeout(() => setAddedBundleId(""), 2000);
  };

  return (
    <div className="offers-page">
      <section className="offers-hero">
        <div className="offers-hero-left">
          <span className="offers-eyebrow">
            <FiPercent /> Kitchen Specials &amp; Promos
          </span>
          <h1>Freshly plated deals, cooked to order</h1>
          <p>
            Unlock instant basket savings with our active kitchen code, pair
            signature meal combos in one click, and discover chef value picks
            under $16.
          </p>

          <div className="offers-perks-row">
            <span>
              <FiClock /> Prepared fresh daily
            </span>
            <span>
              <FiShield /> Instant Stripe checkout
            </span>
            <span>
              <FiZap /> One-click combo add
            </span>
          </div>
        </div>

        <div className="offers-coupon-card">
          <div className="coupon-top">
            <span className="coupon-badge">
              <FiTag /> Active Storefront Promo
            </span>
            <strong>$10 OFF</strong>
          </div>
          <p className="coupon-desc">
            Apply this code inside Your Basket to deduct $10 from your order
            total before delivery checkout.
          </p>
          <div className="coupon-code-box">
            <code>FREE12</code>
            <button type="button" onClick={handleCopyCode}>
              {copiedCode ? <FiCheck /> : <FiCopy />}
              <span>{copiedCode ? "Copied" : "Copy Code"}</span>
            </button>
          </div>
          <Link to="/cart" className="coupon-basket-link">
            <span>Apply in Your Basket</span>
            <FiArrowRight />
          </Link>
        </div>
      </section>

      {bundles.length > 0 && (
        <section className="offers-bundles-section">
          <div className="offers-section-head">
            <div>
              <span className="ui-section-eyebrow">Curated Pairings</span>
              <h2>One-Click Meal Combos</h2>
            </div>
            <Link to="/menu" className="offers-link-all">
              <span>Customize on Menu</span>
              <FiArrowRight />
            </Link>
          </div>

          <div className="offers-bundles-grid">
            {bundles.map((bundle) => {
              const justAdded = addedBundleId === bundle.id;
              return (
                <article className="bundle-card" key={bundle.id}>
                  <div className="bundle-card-top">
                    <span className="bundle-badge">{bundle.badge}</span>
                    <span className="bundle-savings">{bundle.savings}</span>
                  </div>

                  <h3>{bundle.title}</h3>
                  <p className="bundle-subtitle">{bundle.subtitle}</p>

                  <div className="bundle-items-preview">
                    {bundle.items.map((dish) => (
                      <Link
                        to={`/dish/${dish._id}`}
                        key={dish._id}
                        className="bundle-dish-chip"
                      >
                        <img
                          src={resolveDishImage(dish.image, url)}
                          alt={dish.name}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = assets.logo;
                          }}
                        />
                        <div>
                          <strong>{dish.name}</strong>
                          <span className="tabular-nums">${dish.price}</span>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="bundle-card-footer">
                    <div>
                      <span className="bundle-price-label">Combo Total</span>
                      <strong className="bundle-price tabular-nums">
                        ${bundle.total}
                      </strong>
                    </div>

                    <button
                      type="button"
                      className={`bundle-add-btn ${justAdded ? "is-added" : ""}`}
                      onClick={() => handleAddBundle(bundle)}
                    >
                      {justAdded ? <FiCheck /> : <FiPlus />}
                      <span>{justAdded ? "Added Pair" : "Add Combo"}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {valuePicks.length > 0 && (
        <section className="offers-value-section">
          <div className="offers-section-head">
            <div>
              <span className="ui-section-eyebrow">Everyday Favorites</span>
              <h2>Chef Picks Under $16</h2>
            </div>
            <Link to="/menu" className="offers-link-all">
              <span>View Full Menu</span>
              <FiArrowRight />
            </Link>
          </div>

          <div className="offers-value-grid">
            {valuePicks.map((item, idx) => (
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
        </section>
      )}

      <section className="offers-guarantee-bar">
        <div className="guarantee-icon">
          <FiGift />
        </div>
        <div>
          <h3>Looking for office or event catering?</h3>
          <p>
            Reach our kitchen desk directly for custom group trays and scheduled
            drop-offs.
          </p>
        </div>
        <Link to="/contact" className="ui-btn-primary">
          <span>Contact Kitchen Desk</span>
          <FiArrowRight />
        </Link>
      </section>

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </div>
  );
};

export default Offers;
