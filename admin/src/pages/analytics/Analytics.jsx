import React, { useCallback, useEffect, useMemo, useState } from "react";
import "./analytics.css";
import axios from "axios";
import { toast } from "react-toastify";
import {
  ChartIcon,
  DollarIcon,
  LayersIcon,
  PackageIcon,
  RefreshIcon,
} from "../../components/Icons";

const Analytics = ({ url }) => {
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMetrics = useCallback(async () => {
    setLoading(true);
    try {
      const [foodRes, orderRes] = await Promise.all([
        axios.get(`${url}/api/food/list`),
        axios.get(`${url}/api/order/list`),
      ]);
      if (foodRes.data.success) setFoods(foodRes.data.data || []);
      if (orderRes.data.success) setOrders(orderRes.data.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Unable to fetch live analytics from server");
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    loadMetrics();
  }, [loadMetrics]);

  const metrics = useMemo(() => {
    const totalRevenue = orders.reduce(
      (sum, o) => sum + Number(o.amount || 0),
      0
    );
    const avgOrder =
      orders.length > 0 ? (totalRevenue / orders.length).toFixed(2) : "0.00";

    const statusCounts = {
      processing: 0,
      transit: 0,
      delivered: 0,
    };

    const dishUnits = {};
    const categoryOrderUnits = {};

    orders.forEach((order) => {
      const s = (order.status || "").toLowerCase();
      if (s === "delivered") statusCounts.delivered += 1;
      else if (s === "out for delivery") statusCounts.transit += 1;
      else statusCounts.processing += 1;

      (order.items || []).forEach((item) => {
        const qty = Number(item.quantity || 1);
        const key = item.name || "Unknown Dish";
        dishUnits[key] = (dishUnits[key] || 0) + qty;
        if (item.category) {
          categoryOrderUnits[item.category] =
            (categoryOrderUnits[item.category] || 0) + qty;
        }
      });
    });

    const categoryCatalogCounts = {};
    foods.forEach((item) => {
      if (item.category) {
        categoryCatalogCounts[item.category] =
          (categoryCatalogCounts[item.category] || 0) + 1;
      }
    });

    const allCategories = Array.from(
      new Set([
        ...Object.keys(categoryCatalogCounts),
        ...Object.keys(categoryOrderUnits),
      ])
    );

    const categoryBreakdown = allCategories
      .map((cat) => ({
        category: cat,
        dishes: categoryCatalogCounts[cat] || 0,
        orderedUnits: categoryOrderUnits[cat] || 0,
      }))
      .sort((a, b) => b.dishes - a.dishes || b.orderedUnits - a.orderedUnits);

    const maxCategoryCount = Math.max(
      1,
      ...categoryBreakdown.map((c) => Math.max(c.dishes, c.orderedUnits))
    );

    const topDishes = Object.entries(dishUnits)
      .map(([name, units]) => ({ name, units }))
      .sort((a, b) => b.units - a.units)
      .slice(0, 6);

    return {
      totalRevenue,
      avgOrder,
      statusCounts,
      categoryBreakdown,
      maxCategoryCount,
      topDishes,
    };
  }, [foods, orders]);

  const totalOrdersSafe = Math.max(1, orders.length);

  return (
    <div className="analytics-page">
      <div className="admin-page-header">
        <div>
          <span className="admin-eyebrow">Performance Insights</span>
          <h1>Kitchen Analytics</h1>
          <p>
            Live revenue totals, fulfillment pipeline health, and menu category
            distribution across your catalog.
          </p>
        </div>
        <button
          type="button"
          className="analytics-refresh-btn"
          onClick={loadMetrics}
          disabled={loading}
        >
          <RefreshIcon />
          <span>{loading ? "Refreshing..." : "Refresh Data"}</span>
        </button>
      </div>

      <div className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <span className="admin-kpi-icon">
            <DollarIcon />
          </span>
          <div>
            <p className="admin-kpi-label">Gross Revenue</p>
            <strong className="admin-kpi-value tabular-nums">
              ${metrics.totalRevenue}
            </strong>
          </div>
        </div>

        <div className="admin-kpi-card">
          <span className="admin-kpi-icon">
            <PackageIcon />
          </span>
          <div>
            <p className="admin-kpi-label">Total Orders</p>
            <strong className="admin-kpi-value tabular-nums">
              {orders.length}
            </strong>
          </div>
        </div>

        <div className="admin-kpi-card">
          <span className="admin-kpi-icon">
            <ChartIcon />
          </span>
          <div>
            <p className="admin-kpi-label">Avg. Order Value</p>
            <strong className="admin-kpi-value tabular-nums">
              ${metrics.avgOrder}
            </strong>
          </div>
        </div>

        <div className="admin-kpi-card">
          <span className="admin-kpi-icon">
            <LayersIcon />
          </span>
          <div>
            <p className="admin-kpi-label">Active Dishes</p>
            <strong className="admin-kpi-value tabular-nums">
              {foods.length}
            </strong>
          </div>
        </div>
      </div>

      <div className="analytics-grid">
        <section className="analytics-card">
          <div className="analytics-card-head">
            <h2>Fulfillment Pipeline</h2>
            <span className="tabular-nums">{orders.length} total</span>
          </div>

          <div className="pipeline-bars">
            <div className="pipeline-row">
              <div className="pipeline-labels">
                <span>Food Processing</span>
                <strong className="tabular-nums">
                  {metrics.statusCounts.processing}
                </strong>
              </div>
              <div className="pipeline-track">
                <div
                  className="pipeline-fill is-processing"
                  style={{
                    width: `${
                      (metrics.statusCounts.processing / totalOrdersSafe) * 100
                    }%`,
                  }}
                />
              </div>
            </div>

            <div className="pipeline-row">
              <div className="pipeline-labels">
                <span>Out for Delivery</span>
                <strong className="tabular-nums">
                  {metrics.statusCounts.transit}
                </strong>
              </div>
              <div className="pipeline-track">
                <div
                  className="pipeline-fill is-transit"
                  style={{
                    width: `${
                      (metrics.statusCounts.transit / totalOrdersSafe) * 100
                    }%`,
                  }}
                />
              </div>
            </div>

            <div className="pipeline-row">
              <div className="pipeline-labels">
                <span>Delivered</span>
                <strong className="tabular-nums">
                  {metrics.statusCounts.delivered}
                </strong>
              </div>
              <div className="pipeline-track">
                <div
                  className="pipeline-fill is-delivered"
                  style={{
                    width: `${
                      (metrics.statusCounts.delivered / totalOrdersSafe) * 100
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="analytics-card">
          <div className="analytics-card-head">
            <h2>Top Ordered Dishes</h2>
            <span>By quantity</span>
          </div>

          {metrics.topDishes.length === 0 ? (
            <p className="analytics-empty-note">
              No order items recorded yet. Once customers check out, top dishes
              will rank here.
            </p>
          ) : (
            <ul className="top-dishes-list">
              {metrics.topDishes.map((dish, idx) => (
                <li key={dish.name} className="top-dish-row">
                  <span className="top-dish-rank tabular-nums">{idx + 1}</span>
                  <span className="top-dish-name">{dish.name}</span>
                  <strong className="top-dish-units tabular-nums">
                    {dish.units} sold
                  </strong>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="analytics-card analytics-full-card">
        <div className="analytics-card-head">
          <h2>Menu &amp; Demand by Category</h2>
          <span>Catalog dishes vs. ordered units</span>
        </div>

        {metrics.categoryBreakdown.length === 0 ? (
          <p className="analytics-empty-note">No categories loaded yet.</p>
        ) : (
          <div className="category-bars">
            {metrics.categoryBreakdown.map((item) => (
              <div className="category-bar-row" key={item.category}>
                <div className="category-bar-title">{item.category}</div>
                <div className="category-bar-tracks">
                  <div className="cat-bar-line">
                    <div
                      className="cat-bar-fill dishes"
                      style={{
                        width: `${
                          (item.dishes / metrics.maxCategoryCount) * 100
                        }%`,
                      }}
                    />
                    <span className="tabular-nums">
                      {item.dishes} dishes
                    </span>
                  </div>
                  <div className="cat-bar-line">
                    <div
                      className="cat-bar-fill orders"
                      style={{
                        width: `${
                          (item.orderedUnits / metrics.maxCategoryCount) * 100
                        }%`,
                      }}
                    />
                    <span className="tabular-nums">
                      {item.orderedUnits} ordered
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Analytics;
