import React, { useContext, useMemo, useRef } from "react";
import "./explore.css";
import { menu_list } from "../../assets/frontend_assets/assets";
import { StoreContext } from "../context/StoreContext";
import { Reveal, SectionHeader } from "../ui/Reveal";
import {
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiGrid,
  FiX,
} from "react-icons/fi";

const Explore = ({ category, setcategory }) => {
  const { food_list } = useContext(StoreContext);
  const railRef = useRef(null);

  const categoryCounts = useMemo(() => {
    const map = {};
    for (const dish of food_list) {
      if (dish?.category) {
        map[dish.category] = (map[dish.category] || 0) + 1;
      }
    }
    return map;
  }, [food_list]);

  const categories = useMemo(
    () => ["All", ...menu_list.map((item) => item.menu_name)],
    []
  );

  const stepCategory = (direction) => {
    const currentIndex = categories.indexOf(category);
    const safeIndex = currentIndex === -1 ? 0 : currentIndex;
    const nextIndex =
      (safeIndex + direction + categories.length) % categories.length;
    const nextCategory = categories[nextIndex];
    setcategory(nextCategory);

    if (nextCategory === "All") {
      railRef.current?.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      const targetBtn = railRef.current?.querySelector(
        `[data-category="${CSS.escape(nextCategory)}"]`
      );
      targetBtn?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  return (
    <Reveal>
      <section className="explore-menu" id="explore-menu">
        <SectionHeader
          eyebrow="Curated Cuisines"
          title="Explore our menu"
          subtitle="Choose a signature category below to filter dishes, or browse the complete kitchen selection."
          action={
            <div className="explore-header-controls">
              <div className="explore-scroll-arrows" aria-label="Cycle categories">
                <button
                  type="button"
                  className="explore-arrow-btn"
                  onClick={() => stepCategory(-1)}
                  aria-label="Previous category"
                  title="Previous category"
                >
                  <FiChevronLeft />
                </button>
                <button
                  type="button"
                  className="explore-arrow-btn"
                  onClick={() => stepCategory(1)}
                  aria-label="Next category"
                  title="Next category"
                >
                  <FiChevronRight />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setcategory("All")}
                className={`explore-all-btn ${category === "All" ? "active" : ""}`}
              >
                <FiGrid />
                <span>All Dishes</span>
                {food_list.length > 0 && (
                  <span className="explore-all-count tabular-nums">
                    {food_list.length}
                  </span>
                )}
              </button>
            </div>
          }
        />

        <div className="explore-rail-wrap">
          <div
            ref={railRef}
            className="explore-menu-list"
            role="tablist"
            aria-label="Food categories"
          >
            {menu_list.map((item, index) => {
              const isActive = category === item.menu_name;
              const dishCount = categoryCounts[item.menu_name];
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-category={item.menu_name}
                  onClick={() =>
                    setcategory((prev) =>
                      prev === item.menu_name ? "All" : item.menu_name
                    )
                  }
                  key={index}
                  className={`explore-menu-list-item ${
                    isActive ? "is-active" : ""
                  }`}
                >
                  {isActive && (
                    <span className="explore-active-badge" aria-hidden="true">
                      <FiCheck />
                    </span>
                  )}

                  <div className="explore-img-stage">
                    <div className="explore-img-ring">
                      <img src={item.menu_image} alt={item.menu_name} />
                    </div>
                  </div>

                  <div className="explore-item-text">
                    <p>{item.menu_name}</p>
                    {typeof dishCount === "number" && (
                      <span className="explore-item-count tabular-nums">
                        {dishCount} {dishCount === 1 ? "dish" : "dishes"}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {category !== "All" && (
          <div className="explore-active-bar">
            <span>
              Filtering menu by <strong>{category}</strong>
            </span>
            <button
              type="button"
              className="explore-clear-chip"
              onClick={() => setcategory("All")}
            >
              <span>Show all dishes</span>
              <FiX />
            </button>
          </div>
        )}
      </section>
    </Reveal>
  );
};

export default Explore;
