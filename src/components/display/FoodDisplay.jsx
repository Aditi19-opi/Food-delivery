import React, { useContext, useEffect, useRef, useState } from "react";
import "./food.css";
import { StoreContext } from "../context/StoreContext";
import FoodItem from "../fooditem/FoodItem";
import { EmptyState, FoodGridSkeleton, SectionHeader } from "../ui/Reveal";
import { FiChevronLeft, FiChevronRight, FiSliders, FiWifiOff } from "react-icons/fi";

const ITEMS_PER_PAGE = 8;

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
  const { food_list } = useContext(StoreContext);
  const [timedOut, setTimedOut] = useState(false);
  const [pagination, setPagination] = useState({ category, page: 1 });
  const sectionRef = useRef(null);

  useEffect(() => {
    if (food_list.length > 0) return;
    const timer = setTimeout(() => setTimedOut(true), 3500);
    return () => clearTimeout(timer);
  }, [food_list.length]);

  const filteredItems = food_list.filter(
    (item) => category === "All" || category === item.category
  );

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const currentPage =
    pagination.category === category
      ? Math.min(pagination.page, totalPages)
      : 1;

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const goToPage = (nextPage) => {
    const clamped = Math.max(1, Math.min(nextPage, totalPages));
    setPagination({ category, page: clamped });
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <section ref={sectionRef} className="food-display" id="food-display">
      <SectionHeader
        eyebrow={category === "All" ? "Full Kitchen Menu" : `Category: ${category}`}
        title={category === "All" ? "Top dishes near you" : `${category} selection`}
        subtitle="Prepared fresh when you order, with transparent pricing and instant cart syncing."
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

      {food_list.length === 0 ? (
        timedOut ? (
          <EmptyState
            icon={<FiWifiOff />}
            title="Unable to load dishes"
            description="Could not retrieve the menu from the API server at http://localhost:3000. Please ensure the backend server is running and refresh the page."
          />
        ) : (
          <FoodGridSkeleton count={8} />
        )
      ) : filteredItems.length === 0 ? (
        <EmptyState
          icon={<FiSliders />}
          title={`No dishes in ${category} yet`}
          description="Try selecting another category from the menu strip above or view all dishes."
        />
      ) : (
        <>
          <div className="food-display-list" key={`${category}-${currentPage}`}>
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
    </section>
  );
};

export default FoodDisplay;
