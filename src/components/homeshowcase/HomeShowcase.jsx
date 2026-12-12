import React, { useContext, useMemo, useState } from "react";
import "./homeshowcase.css";
import { StoreContext } from "../context/StoreContext";
import FoodItem from "../fooditem/FoodItem";
import DishModal from "../fooditem/DishModal";
import { FoodGridSkeleton, Reveal, SectionHeader } from "../ui/Reveal";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiAward,
  FiClock,
  FiCreditCard,
  FiMapPin,
  FiPercent,
  FiTag,
} from "react-icons/fi";

const JOURNEY_STEPS = [
  {
    step: "01",
    icon: <FiAward />,
    title: "Cooked Fresh to Order",
    desc: "Every salad, hand-rolled wrap, and pasta bowl starts cooking only after your ticket hits our kitchen.",
    cta: { label: "Browse Menu", to: "/menu" },
  },
  {
    step: "02",
    icon: <FiCreditCard />,
    title: "Encrypted Stripe Checkout",
    desc: "Apply promo codes like FREE12 in your basket and complete payment securely in seconds.",
    cta: { label: "See Active Deals", to: "/offers" },
  },
  {
    step: "03",
    icon: <FiMapPin />,
    title: "Live Kitchen Tracking",
    desc: "Follow your order in real time from Food Processing to Out for Delivery and Delivered.",
    cta: { label: "Track My Orders", to: "/myorders" },
  },
];

const HomeShowcase = () => {
  const { food_list } = useContext(StoreContext);
  const [selectedDish, setSelectedDish] = useState(null);

  const signaturePicks = useMemo(() => {
    if (!food_list.length) return [];
    const seenCategories = new Set();
    const picks = [];

    for (const dish of food_list) {
      if (dish.category && !seenCategories.has(dish.category)) {
        seenCategories.add(dish.category);
        picks.push(dish);
      }
      if (picks.length === 4) break;
    }

    if (picks.length < 4) {
      for (const dish of food_list) {
        if (!picks.some((p) => p._id === dish._id)) {
          picks.push(dish);
        }
        if (picks.length === 4) break;
      }
    }
    return picks;
  }, [food_list]);

  return (
    <div className="home-showcase">
      <Reveal>
        <section className="showcase-picks" aria-label="Chef's signature dishes">
          <SectionHeader
            eyebrow="Tonight's Spotlight"
            title="Chef's signature picks"
            subtitle="A hand-picked preview from across our kitchen. Open the full menu to search, filter by price or meal mood, and explore all categories."
            action={
              <Link to="/menu" className="showcase-menu-cta">
                <span>View Full Menu ({food_list.length || "All"})</span>
                <FiArrowRight />
              </Link>
            }
          />

          {food_list.length === 0 ? (
            <FoodGridSkeleton count={4} />
          ) : (
            <div className="showcase-picks-grid">
              {signaturePicks.map((item, idx) => (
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
        </section>
      </Reveal>

      <Reveal>
        <section className="showcase-promo-banner" aria-label="Featured offer">
          <div className="promo-banner-copy">
            <span className="promo-banner-pill">
              <FiPercent /> Limited Kitchen Offer
            </span>
            <h2>Save $10 on your basket with code FREE12</h2>
            <p>
              Pair your favorite mains with one-click combo bundles or copy the
              promo code directly on our Deals &amp; Offers page.
            </p>
          </div>

          <div className="promo-banner-actions">
            <div className="promo-code-chip">
              <FiTag />
              <span>FREE12</span>
            </div>
            <Link to="/offers" className="promo-banner-btn">
              <span>Explore Deals &amp; Combos</span>
              <FiArrowRight />
            </Link>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="showcase-journey" aria-label="How Tomato works">
          <SectionHeader
            eyebrow="From Stove to Doorstep"
            title="How Tomato delivers fresh"
            subtitle="Built for speed, transparency, and warm plating every evening."
            action={
              <span className="journey-hours-pill">
                <FiClock /> Open Daily • 9:00 AM – 11:00 PM
              </span>
            }
          />

          <div className="journey-grid">
            {JOURNEY_STEPS.map((item) => (
              <article className="journey-card" key={item.step}>
                <div className="journey-card-top">
                  <span className="journey-icon">{item.icon}</span>
                  <span className="journey-step-num tabular-nums">
                    {item.step}
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <Link to={item.cta.to} className="journey-card-link">
                  <span>{item.cta.label}</span>
                  <FiArrowRight />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </div>
  );
};

export default HomeShowcase;
