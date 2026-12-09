import React from "react";
import "./explore.css";
import { menu_list } from "../../assets/frontend_assets/assets";
import { Reveal, SectionHeader } from "../ui/Reveal";
import { FiGrid } from "react-icons/fi";

const Explore = ({ category, setcategory }) => {
  return (
    <Reveal>
      <section className="explore-menu" id="explore-menu">
        <SectionHeader
          eyebrow="Browse by Craving"
          title="Explore our menu"
          subtitle="Select a culinary category to filter the kitchen menu, or view every dish available today."
          action={
            <button
              type="button"
              onClick={() => setcategory("All")}
              className={`explore-all-btn ${category === "All" ? "active" : ""}`}
            >
              <FiGrid />
              <span>All Dishes</span>
            </button>
          }
        />

        <div className="explore-menu-list" role="tablist" aria-label="Food categories">
          {menu_list.map((item, index) => {
            const isActive = category === item.menu_name;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() =>
                  setcategory((prev) =>
                    prev === item.menu_name ? "All" : item.menu_name
                  )
                }
                key={index}
                className={`explore-menu-list-item ${isActive ? "is-active" : ""}`}
              >
                <div className="explore-img-ring">
                  <img src={item.menu_image} alt={item.menu_name} />
                </div>
                <p>{item.menu_name}</p>
              </button>
            );
          })}
        </div>
      </section>
    </Reveal>
  );
};

export default Explore;
