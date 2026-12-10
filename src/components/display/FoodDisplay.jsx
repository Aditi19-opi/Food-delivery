import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import "./food.css";
import { StoreContext } from "../context/StoreContext";
import FoodItem from "../fooditem/FoodItem";
import DishModal from "../fooditem/DishModal";
import { EmptyState, FoodGridSkeleton, SectionHeader } from "../ui/Reveal";
import {
  FiChevronLeft,
  FiChevronRight,
  FiHeart,
  FiSearch,
  FiSliders,
  FiWifiOff,
  FiX,
} from "react-icons/fi";

const ITEMS_PER_PAGE = 8;

const PRICE_RANGES = [
  { id: "all", label: "All Prices" },
  { id: "under15", label: "Under $15" },
  { id: "15to20", label: "$15 – $20" },
  { id: "over20", label: "$20+" },
];

const getPageNumbers = (currentPage, totalPages) => {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  if (start > 2) pages.push("ellipsis-start");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < totalPages - 1) pages.push("ellipsis-end");
  pages.push(totalPages);
  return pages;
};

const FoodDisplay = ({ category }) => {
  const {
    food_list,
    favorites,
    searchQuery,
    setSearchQuery,
    searchFocusTick,
  } = useContext(StoreContext);

  const [timedOut, setTimedOut] = useState(false);
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);

  const filterKey = `${category}|${searchQuery}|${priceRange}|${sortBy}|${onlyFavorites}`;
  const [pagination, setPagination] = useState({ key: filterKey, page: 1 });

  const sectionRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (food_list.length > 0) return;
    const timer = setTimeout(() => setTimedOut(true), 3500);
    return () => clearTimeout(timer);
  }, [food_list.length]);

  useEffect(() => {
    if (searchFocusTick === 0) return;
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    const timer = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 280);
    return () => clearTimeout(timer);
  }, [searchFocusTick]);

  const savedInMenuCount = useMemo(
    () => food_list.filter((item) => favorites.includes(item._id)).length,
    [food_list, favorites]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = food_list.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (onlyFavorites && !favorites.includes(item._id)) return false;

      if (q) {
        const hay = `${item.name || ""} ${item.description || ""} ${
          item.category || ""
        }`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      const price = Number(item.price || 0);
      if (priceRange === "under15" && price >= 15) return false;
      if (priceRange === "15to20" && (price < 15 || price > 20)) return false;
      if (priceRange === "over20" && price <= 20) return false;

      return true;
    });

    if (sortBy === "price-asc") {
      return [...matches].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (sortBy === "price-desc") {
      return [...matches].sort((a, b) => Number(b.price) - Number(a.price));
    }
    if (sortBy === "name-asc") {
      return [...matches].sort((a, b) =>
        (a.name || "").localeCompare(b.name || "")
      );
    }
    return matches;
  }, [food_list, category, onlyFavorites, favorites, searchQuery, priceRange, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const currentPage =
    pagination.key === filterKey ? Math.min(pagination.page, totalPages) : 1;

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    priceRange !== "all" ||
    sortBy !== "default" ||
    onlyFavorites;

  const resetFilters = () => {
    setSearchQuery("");
    setPriceRange("all");
    setSortBy("default");
    setOnlyFavorites(false);
  };

  const goToPage = (nextPage) => {
    const clamped = Math.max(1, Math.min(nextPage, totalPages));
    setPagination({ key: filterKey, page: clamped });
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <section ref={sectionRef} className="food-display" id="food-display">
      <SectionHeader
        eyebrow={
          onlyFavorites
            ? "Saved Favorites"
            : category === "All"
            ? "Full Kitchen Menu"
            : `Category: ${category}`
        }
        title={
          onlyFavorites
            ? "Your favorite dishes"
            : category === "All"
            ? "Top dishes near you"
            : `${category} selection`
        }
        subtitle="Search by dish or flavor, filter by price, save favorites, or click any card for a closer look."
        action={
          food_list.length > 0 && (
            <span className="dish-count-pill tabular-nums">
              {filteredItems.length > 0
                ? `Showing ${startIndex + 1}–${Math.min(
                    startIndex + ITEMS_PER_PAGE,
                    filteredItems.length
                  )} of ${filteredItems.length}`
                : "0 dishes"}
            </span>
          )
        }
      />

      {food_list.length > 0 && (
        <div className="food-controls-bar" aria-label="Menu search and filters">
          <div className="food-search-box">
            <FiSearch className="food-search-icon" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, ingredients, or categories..."
              aria-label="Search menu dishes"
            />
            {searchQuery && (
              <button
                type="button"
                className="food-search-clear"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <FiX />
              </button>
            )}
          </div>

          <div className="food-filter-cluster">
            <div className="price-filter-pills" role="group" aria-label="Price range">
              {PRICE_RANGES.map((range) => (
                <button
                  key={range.id}
                  type="button"
                  className={`price-pill ${priceRange === range.id ? "active" : ""}`}
                  onClick={() => setPriceRange(range.id)}
                >
                  {range.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`favorites-filter-btn ${onlyFavorites ? "active" : ""}`}
              onClick={() => setOnlyFavorites((prev) => !prev)}
              aria-pressed={onlyFavorites}
            >
              <FiHeart />
              <span>Saved</span>
              <span className="fav-count-pill tabular-nums">
                {savedInMenuCount}
              </span>
            </button>

            <label className="sort-select-wrap">
              <FiSliders aria-hidden="true" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort dishes"
              >
                <option value="default">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </label>
          </div>
        </div>
      )}

      {food_list.length === 0 ? (
        timedOut ? (
          <EmptyState
            icon={<FiWifiOff />}
            title="Unable to load dishes"
            description={`Could not retrieve the menu from the API server at ${import.meta.env.VITE_API_URL}. Please ensure the backend server is running and refresh the page.`}
          />
        ) : (
          <FoodGridSkeleton count={8} />
        )
      ) : filteredItems.length === 0 ? (
        <EmptyState
          icon={onlyFavorites ? <FiHeart /> : <FiSliders />}
          title={
            onlyFavorites
              ? "No saved favorites match"
              : "No dishes match your filters"
          }
          description={
            onlyFavorites
              ? "Tap the heart icon on any dish card to bookmark your favorites for quick access."
              : "Try adjusting your search keywords, price range, or category selection."
          }
          action={
            hasActiveFilters && (
              <button
                type="button"
                className="ui-btn-primary"
                onClick={resetFilters}
              >
                Reset All Filters
              </button>
            )
          }
        />
      ) : (
        <>
          <div className="food-display-list" key={`${filterKey}-${currentPage}`}>
            {paginatedItems.map((item, idx) => (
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

          {totalPages > 1 && (
            <nav className="pagination-bar" aria-label="Dish menu pagination">
              <button
                type="button"
                className="pagination-nav-btn"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
              >
                <FiChevronLeft />
                <span>Previous</span>
              </button>

              <div className="pagination-pages">
                {pageNumbers.map((entry) =>
                  typeof entry === "string" ? (
                    <span key={entry} className="pagination-ellipsis" aria-hidden="true">
                      …
                    </span>
                  ) : (
                    <button
                      key={entry}
                      type="button"
                      className={`pagination-page-btn tabular-nums ${
                        entry === currentPage ? "active" : ""
                      }`}
                      onClick={() => goToPage(entry)}
                      aria-label={`Page ${entry}`}
                      aria-current={entry === currentPage ? "page" : undefined}
                    >
                      {entry}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                className="pagination-nav-btn"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next page"
              >
                <span>Next</span>
                <FiChevronRight />
              </button>
            </nav>
          )}
        </>
      )}

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </section>
  );
};

export default FoodDisplay;
