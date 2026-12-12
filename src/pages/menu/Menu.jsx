import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import "./menu.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import { StoreContext } from "../../components/context/StoreContext";
import { assets, menu_list } from "../../assets/frontend_assets/assets";
import { getDishDetailsMeta, resolveDishImage } from "../../utils/dishHelpers";
import FoodItem from "../../components/fooditem/FoodItem";
import DishModal from "../../components/fooditem/DishModal";
import { EmptyState, FoodGridSkeleton } from "../../components/ui/Reveal";
import {
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiExternalLink,
  FiFilter,
  FiGrid,
  FiHeart,
  FiList,
  FiMinus,
  FiPlus,
  FiSearch,
  FiShoppingBag,
  FiSliders,
  FiTag,
  FiWifiOff,
  FiX,
} from "react-icons/fi";

const MEAL_MOODS = [
  { id: "all", label: "All Moods", categories: null },
  { id: "light", label: "Fresh & Light", categories: ["Salad", "Pure Veg"] },
  {
    id: "hearty",
    label: "Hearty & Warm",
    categories: ["Pasta", "Noodles", "Rolls"],
  },
  { id: "bites", label: "Quick Bites", categories: ["Sandwich"] },
  { id: "sweet", label: "Sweet Treats", categories: ["Cake", "Deserts"] },
];

const Menu = () => {
  const { category: paramCategory } = useParams();
  const navigate = useNavigate();
  const {
    food_list,
    cartItem,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    favorites,
    toggleFavorite,
    isFavorite,
    searchQuery,
    setSearchQuery,
    searchFocusTick,
    url,
  } = useContext(StoreContext);

  const activeCategory = paramCategory ? decodeURIComponent(paramCategory) : "All";

  const maxCatalogPrice = useMemo(() => {
    if (!food_list.length) return 30;
    const highest = Math.max(
      ...food_list.map((d) => Number(d.price || 0)),
      20
    );
    return Math.ceil(highest);
  }, [food_list]);

  const [mealMood, setMealMood] = useState("all");
  const [priceCap, setPriceCap] = useState(null);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [onlyInBasket, setOnlyInBasket] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);
  const [timedOut, setTimedOut] = useState(false);

  const effectivePriceCap =
    priceCap === null ? maxCatalogPrice : Math.min(priceCap, maxCatalogPrice);

  const filterKey = `${activeCategory}|${mealMood}|${effectivePriceCap}|${onlyFavorites}|${onlyInBasket}|${sortBy}|${searchQuery}|${viewMode}`;
  const [pagination, setPagination] = useState({ key: filterKey, page: 1 });

  const searchInputRef = useRef(null);
  const stageTopRef = useRef(null);

  useEffect(() => {
    if (food_list.length > 0) return;
    const timer = setTimeout(() => setTimedOut(true), 3500);
    return () => clearTimeout(timer);
  }, [food_list.length]);

  useEffect(() => {
    if (searchFocusTick === 0) return;
    searchInputRef.current?.focus();
    stageTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [searchFocusTick]);

  const handleCategoryChange = (cat) => {
    if (!cat || cat === "All") {
      navigate("/menu");
    } else {
      navigate(`/menu/${encodeURIComponent(cat)}`);
    }
  };

  const categoryCounts = useMemo(() => {
    const map = {};
    for (const dish of food_list) {
      if (dish?.category) {
        map[dish.category] = (map[dish.category] || 0) + 1;
      }
    }
    return map;
  }, [food_list]);

  const basketCount = useMemo(
    () =>
      Object.values(cartItem || {}).reduce(
        (sum, qty) => sum + (qty > 0 ? qty : 0),
        0
      ),
    [cartItem]
  );

  const basketSubtotal = getTotalCartAmount();

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const activeMood = MEAL_MOODS.find((m) => m.id === mealMood);

    const list = food_list.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) {
        return false;
      }
      if (
        activeMood?.categories &&
        !activeMood.categories.includes(item.category)
      ) {
        return false;
      }
      if (Number(item.price || 0) > effectivePriceCap) return false;
      if (onlyFavorites && !favorites.includes(item._id)) return false;
      if (onlyInBasket && !(cartItem[item._id] > 0)) return false;

      if (q) {
        const hay = `${item.name || ""} ${item.description || ""} ${
          item.category || ""
        }`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => Number(b.price) - Number(a.price));
    }
    if (sortBy === "name-asc") {
      return [...list].sort((a, b) =>
        (a.name || "").localeCompare(b.name || "")
      );
    }
    if (sortBy === "basket-first") {
      return [...list].sort(
        (a, b) => (cartItem[b._id] || 0) - (cartItem[a._id] || 0)
      );
    }
    return list;
  }, [
    food_list,
    activeCategory,
    mealMood,
    effectivePriceCap,
    onlyFavorites,
    onlyInBasket,
    favorites,
    cartItem,
    searchQuery,
    sortBy,
  ]);

  const itemsPerPage = viewMode === "list" ? 10 : 9;
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / itemsPerPage));
  const currentPage =
    pagination.key === filterKey ? Math.min(pagination.page, totalPages) : 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedItems = filteredItems.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const hasFilters =
    activeCategory !== "All" ||
    mealMood !== "all" ||
    effectivePriceCap < maxCatalogPrice ||
    onlyFavorites ||
    onlyInBasket ||
    Boolean(searchQuery.trim());

  const resetAllFilters = () => {
    setMealMood("all");
    setPriceCap(null);
    setOnlyFavorites(false);
    setOnlyInBasket(false);
    setSearchQuery("");
    setSortBy("featured");
    if (activeCategory !== "All") {
      navigate("/menu");
    }
  };

  const goToPage = (next) => {
    const clamped = Math.max(1, Math.min(next, totalPages));
    setPagination({ key: filterKey, page: clamped });
    stageTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="menu-screen">
      <section className="menu-banner">
        <div className="menu-banner-copy">
          <span className="menu-banner-eyebrow">Live Kitchen Catalog</span>
          <h1>
            {activeCategory === "All"
              ? "Explore the Full Menu"
              : `${activeCategory} Kitchen Menu`}
          </h1>
          <p>
            Filter by cuisine, meal mood, or price cap, switch between visual
            cards and fast-order list rows, and sync straight to your basket.
          </p>
        </div>

        <div className="menu-banner-stats">
          <div className="menu-stat-tile">
            <span>Matching Dishes</span>
            <strong className="tabular-nums">{filteredItems.length}</strong>
          </div>
          <div className="menu-stat-tile">
            <span>Saved</span>
            <strong className="tabular-nums">{favorites.length}</strong>
          </div>
          <Link to="/cart" className="menu-stat-tile is-basket">
            <span>In Basket</span>
            <strong className="tabular-nums">
              {basketCount} • ${basketSubtotal}
            </strong>
          </Link>
        </div>
      </section>

      <div className="menu-workspace" ref={stageTopRef}>
        <div className="menu-mobile-filter-bar">
          <button
            type="button"
            className="menu-mobile-filter-toggle"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            aria-expanded={mobileFiltersOpen}
          >
            <FiFilter />
            <span>
              {mobileFiltersOpen ? "Hide Filters" : "Filters & Categories"}
            </span>
          </button>
          <span className="menu-mobile-count tabular-nums">
            {filteredItems.length} dishes
          </span>
        </div>

        <aside
          className={`menu-sidebar ${mobileFiltersOpen ? "is-open" : ""}`}
          aria-label="Menu filters"
        >
          <div className="menu-filter-card">
            <div className="filter-card-head">
              <h2>Cuisines</h2>
              {activeCategory !== "All" && (
                <button
                  type="button"
                  className="filter-clear-link"
                  onClick={() => handleCategoryChange("All")}
                >
                  All
                </button>
              )}
            </div>

            <div className="menu-category-stack">
              <button
                type="button"
                className={`menu-cat-row ${
                  activeCategory === "All" ? "active" : ""
                }`}
                onClick={() => handleCategoryChange("All")}
              >
                <span className="cat-all-badge">
                  <FiGrid />
                </span>
                <span className="cat-row-name">All Cuisines</span>
                <span className="cat-row-count tabular-nums">
                  {food_list.length}
                </span>
              </button>

              {menu_list.map((cat) => {
                const isActive = activeCategory === cat.menu_name;
                return (
                  <button
                    key={cat.menu_name}
                    type="button"
                    className={`menu-cat-row ${isActive ? "active" : ""}`}
                    onClick={() =>
                      handleCategoryChange(isActive ? "All" : cat.menu_name)
                    }
                  >
                    <img src={cat.menu_image} alt={cat.menu_name} />
                    <span className="cat-row-name">{cat.menu_name}</span>
                    <span className="cat-row-count tabular-nums">
                      {categoryCounts[cat.menu_name] || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="menu-filter-card">
            <div className="filter-card-head">
              <h2>Meal Mood</h2>
            </div>
            <div className="mood-chips-wrap">
              {MEAL_MOODS.map((mood) => (
                <button
                  key={mood.id}
                  type="button"
                  className={`mood-chip ${mealMood === mood.id ? "active" : ""}`}
                  onClick={() => setMealMood(mood.id)}
                >
                  {mood.label}
                </button>
              ))}
            </div>
          </div>

          <div className="menu-filter-card">
            <div className="filter-card-head">
              <h2>Max Price</h2>
              <strong className="price-cap-readout tabular-nums">
                Up to ${effectivePriceCap}
              </strong>
            </div>
            <input
              type="range"
              min={8}
              max={Math.max(10, maxCatalogPrice)}
              value={Math.max(8, effectivePriceCap)}
              onChange={(e) => setPriceCap(Number(e.target.value))}
              className="menu-price-slider"
              aria-label="Maximum dish price"
            />
            <div className="slider-bounds tabular-nums">
              <span>$8</span>
              <span>${Math.max(10, maxCatalogPrice)}</span>
            </div>
          </div>

          <div className="menu-filter-card">
            <div className="filter-card-head">
              <h2>Quick Filters</h2>
            </div>
            <div className="quick-toggle-stack">
              <button
                type="button"
                className={`quick-toggle-btn ${onlyFavorites ? "active" : ""}`}
                onClick={() => setOnlyFavorites((prev) => !prev)}
                aria-pressed={onlyFavorites}
              >
                <FiHeart />
                <span>Saved Favorites</span>
                <strong className="tabular-nums">{favorites.length}</strong>
              </button>

              <button
                type="button"
                className={`quick-toggle-btn ${onlyInBasket ? "active" : ""}`}
                onClick={() => setOnlyInBasket((prev) => !prev)}
                aria-pressed={onlyInBasket}
              >
                <FiShoppingBag />
                <span>In My Basket</span>
                <strong className="tabular-nums">{basketCount}</strong>
              </button>
            </div>
          </div>
        </aside>

        <main className="menu-stage">
          <div className="menu-toolbar">
            <div className="menu-search-wrap">
              <FiSearch />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, flavors, or ingredients..."
                aria-label="Search menu dishes"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="menu-search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <FiX />
                </button>
              )}
            </div>

            <div className="menu-toolbar-right">
              <label className="menu-sort-box">
                <FiSliders aria-hidden="true" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort dishes"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="basket-first">In Basket First</option>
                </select>
              </label>

              <div className="view-mode-switch" role="group" aria-label="View mode">
                <button
                  type="button"
                  className={viewMode === "grid" ? "active" : ""}
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  title="Grid view"
                >
                  <FiGrid />
                </button>
                <button
                  type="button"
                  className={viewMode === "list" ? "active" : ""}
                  onClick={() => setViewMode("list")}
                  aria-label="Compact list view"
                  title="Compact list view"
                >
                  <FiList />
                </button>
              </div>
            </div>
          </div>

          {hasFilters && (
            <div className="active-filters-strip">
              <span className="active-strip-label">Active:</span>

              {activeCategory !== "All" && (
                <button
                  type="button"
                  className="active-filter-chip"
                  onClick={() => handleCategoryChange("All")}
                >
                  <span>Category: {activeCategory}</span>
                  <FiX />
                </button>
              )}

              {mealMood !== "all" && (
                <button
                  type="button"
                  className="active-filter-chip"
                  onClick={() => setMealMood("all")}
                >
                  <span>
                    {MEAL_MOODS.find((m) => m.id === mealMood)?.label}
                  </span>
                  <FiX />
                </button>
              )}

              {effectivePriceCap < maxCatalogPrice && (
                <button
                  type="button"
                  className="active-filter-chip"
                  onClick={() => setPriceCap(null)}
                >
                  <span>Max ${effectivePriceCap}</span>
                  <FiX />
                </button>
              )}

              {onlyFavorites && (
                <button
                  type="button"
                  className="active-filter-chip"
                  onClick={() => setOnlyFavorites(false)}
                >
                  <span>Saved Only</span>
                  <FiX />
                </button>
              )}

              {onlyInBasket && (
                <button
                  type="button"
                  className="active-filter-chip"
                  onClick={() => setOnlyInBasket(false)}
                >
                  <span>In Basket Only</span>
                  <FiX />
                </button>
              )}

              {searchQuery.trim() && (
                <button
                  type="button"
                  className="active-filter-chip"
                  onClick={() => setSearchQuery("")}
                >
                  <span>“{searchQuery.trim()}”</span>
                  <FiX />
                </button>
              )}

              <button
                type="button"
                className="active-reset-all"
                onClick={resetAllFilters}
              >
                Reset All
              </button>
            </div>
          )}

          {food_list.length === 0 ? (
            timedOut ? (
              <EmptyState
                icon={<FiWifiOff />}
                title="Unable to load dishes"
                description={`Could not retrieve the menu from ${import.meta.env.VITE_API_URL}. Please ensure the backend server is running.`}
              />
            ) : (
              <FoodGridSkeleton count={6} />
            )
          ) : filteredItems.length === 0 ? (
            <EmptyState
              icon={<FiSliders />}
              title="No dishes match these filters"
              description="Try expanding your max price slider, clearing a mood tag, or resetting all filters."
              action={
                <button
                  type="button"
                  className="ui-btn-primary"
                  onClick={resetAllFilters}
                >
                  Reset All Filters
                </button>
              }
            />
          ) : viewMode === "grid" ? (
            <div className="menu-cards-grid" key={`grid-${filterKey}-${currentPage}`}>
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
          ) : (
            <div className="menu-compact-list" key={`list-${filterKey}-${currentPage}`}>
              {paginatedItems.map((item) => {
                const qty = cartItem[item._id] || 0;
                const saved = isFavorite(item._id);
                const meta = getDishDetailsMeta(item);
                return (
                  <article className="menu-list-row" key={item._id}>
                    <img
                      src={resolveDishImage(item.image, url)}
                      alt={item.name}
                      className="menu-list-thumb"
                      onClick={() => setSelectedDish(item)}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = assets.logo;
                      }}
                    />

                    <div className="menu-list-body">
                      <div className="menu-list-badges">
                        <span className="list-cat-pill">{item.category}</span>
                        <span className="list-prep-pill">
                          <FiClock /> {meta.prepTime}
                        </span>
                      </div>
                      <h3 onClick={() => setSelectedDish(item)}>{item.name}</h3>
                      <p>{item.description}</p>
                    </div>

                    <div className="menu-list-actions">
                      <strong className="menu-list-price tabular-nums">
                        ${item.price}
                      </strong>

                      <div className="menu-list-btns">
                        <button
                          type="button"
                          className={`list-icon-btn ${saved ? "is-saved" : ""}`}
                          onClick={() => toggleFavorite(item._id)}
                          aria-label="Toggle favorite"
                        >
                          <FiHeart />
                        </button>
                        <Link
                          to={`/dish/${item._id}`}
                          className="list-icon-btn"
                          title="Open dish page"
                          aria-label={`Open ${item.name} detail page`}
                        >
                          <FiExternalLink />
                        </Link>

                        {qty === 0 ? (
                          <button
                            type="button"
                            className="list-add-btn"
                            onClick={() => addToCart(item._id)}
                          >
                            <FiPlus />
                            <span>Add</span>
                          </button>
                        ) : (
                          <div className="list-qty-stepper">
                            <button
                              type="button"
                              onClick={() => removeFromCart(item._id)}
                              aria-label="Decrease quantity"
                            >
                              <FiMinus />
                            </button>
                            <span className="tabular-nums">{qty}</span>
                            <button
                              type="button"
                              onClick={() => addToCart(item._id)}
                              aria-label="Increase quantity"
                            >
                              <FiPlus />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {totalPages > 1 && (
            <nav className="menu-pagination" aria-label="Menu pagination">
              <button
                type="button"
                className="menu-page-nav"
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
              >
                <FiChevronLeft />
                <span>Previous</span>
              </button>

              <span className="menu-page-indicator tabular-nums">
                Page {currentPage} of {totalPages}
              </span>

              <button
                type="button"
                className="menu-page-nav"
                disabled={currentPage === totalPages}
                onClick={() => goToPage(currentPage + 1)}
              >
                <span>Next</span>
                <FiChevronRight />
              </button>
            </nav>
          )}
        </main>
      </div>

      {basketCount > 0 && (
        <div className="menu-sticky-basket" role="region" aria-label="Basket summary">
          <div className="sticky-basket-left">
            <span className="sticky-basket-badge tabular-nums">
              <FiShoppingBag />
              <span>{basketCount}</span>
            </span>
            <div>
              <strong className="tabular-nums">
                Basket Subtotal: ${basketSubtotal}
              </strong>
              <p>
                <FiTag /> Use code <code>FREE12</code> at basket for $10 off
              </p>
            </div>
          </div>

          <Link to="/cart" className="sticky-basket-cta">
            <span>Review Basket</span>
            <FiArrowRight />
          </Link>
        </div>
      )}

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </div>
  );
};

export default Menu;
