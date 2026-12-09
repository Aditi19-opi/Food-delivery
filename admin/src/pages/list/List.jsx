import React, { useEffect, useState } from "react";
import "./list.css";
import axios from "axios";
import { toast } from "react-toastify";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DollarIcon,
  LayersIcon,
  ListIcon,
  TrashIcon,
} from "../../components/Icons";
import { Link } from "react-router-dom";

const ITEMS_PER_PAGE = 8;

const List = () => {
  const [list, setlist] = useState([]);
  const [page, setPage] = useState(1);
  const url = "http://localhost:3000";

  const fetchList = async () => {
    const response = await axios.get(`${url}/api/food/list`);
    if (response.data.success) {
      setlist(response.data.data);
    } else {
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    let ignore = false;
    async function loadList() {
      const response = await axios.get(`${url}/api/food/list`);
      if (ignore) return;
      if (response.data.success) {
        setlist(response.data.data);
      } else {
        toast.error("Something went wrong");
      }
    }
    loadList();
    return () => {
      ignore = true;
    };
  }, []);

  const removeFood = async (foodId) => {
    const response = await axios.post(`${url}/api/food/remove`, { id: foodId });
    await fetchList();
    if (response.data.success) {
      toast.success(response.data.message);
    } else {
      toast.error("Error");
    }
  };

  const categoryCount = new Set(list.map((item) => item.category)).size;
  const avgPrice =
    list.length > 0
      ? (
          list.reduce((sum, item) => sum + Number(item.price || 0), 0) /
          list.length
        ).toFixed(2)
      : "0.00";

  const totalPages = Math.max(1, Math.ceil(list.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedList = list.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="list-page">
      <div className="admin-page-header">
        <div>
          <span className="admin-eyebrow">Catalog Management</span>
          <h1>All Menu Items</h1>
          <p>
            Inspect live dishes served on the customer storefront and remove
            unavailable items.
          </p>
        </div>
        <Link to="/add" className="list-add-link">
          + Add New Dish
        </Link>
      </div>

      <div className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <span className="admin-kpi-icon">
            <ListIcon />
          </span>
          <div>
            <p className="admin-kpi-label">Total Dishes</p>
            <strong className="admin-kpi-value tabular-nums">
              {list.length}
            </strong>
          </div>
        </div>
        <div className="admin-kpi-card">
          <span className="admin-kpi-icon">
            <LayersIcon />
          </span>
          <div>
            <p className="admin-kpi-label">Active Categories</p>
            <strong className="admin-kpi-value tabular-nums">
              {categoryCount}
            </strong>
          </div>
        </div>
        <div className="admin-kpi-card">
          <span className="admin-kpi-icon">
            <DollarIcon />
          </span>
          <div>
            <p className="admin-kpi-label">Average Price</p>
            <strong className="admin-kpi-value tabular-nums">
              ${avgPrice}
            </strong>
          </div>
        </div>
      </div>

      <div className="list-table-card">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Dish Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>

        {list.length === 0 ? (
          <div className="list-empty-row">
            No menu items found in the catalog yet.
          </div>
        ) : (
          paginatedList.map((item) => (
            <div key={item._id} className="list-table-format list-row">
              <img src={`${url}/images/${item.image}`} alt={item.name} />
              <div className="list-item-name">
                <p>{item.name}</p>
                {item.description && <span>{item.description}</span>}
              </div>
              <div>
                <span className="list-cat-pill">{item.category}</span>
              </div>
              <p className="list-price-cell tabular-nums">${item.price}</p>
              <button
                type="button"
                className="list-delete-btn"
                onClick={() => removeFood(item._id)}
                aria-label={`Remove ${item.name}`}
                title="Remove dish"
              >
                <TrashIcon />
              </button>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <nav className="admin-pagination" aria-label="Menu catalog pagination">
          <span className="admin-pagination-info tabular-nums">
            Showing {startIndex + 1}–
            {Math.min(startIndex + ITEMS_PER_PAGE, list.length)} of {list.length}
          </span>
          <div className="admin-pagination-controls">
            <button
              type="button"
              className="admin-page-nav"
              onClick={() => setPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <ChevronLeftIcon />
              <span>Prev</span>
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                className={`admin-page-num tabular-nums ${
                  num === currentPage ? "active" : ""
                }`}
                onClick={() => setPage(num)}
                aria-current={num === currentPage ? "page" : undefined}
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              className="admin-page-nav"
              onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              <span>Next</span>
              <ChevronRightIcon />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
};

export default List;
