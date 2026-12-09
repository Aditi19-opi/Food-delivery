import React, { useContext, useEffect, useState } from "react";
import "./order.css";
import { StoreContext } from "../../components/context/StoreContext";
import axios from "axios";
import { assets } from "../../assets/frontend_assets/assets";
import { EmptyState } from "../../components/ui/Reveal";
import { Link } from "react-router-dom";
import {
  FiPackage,
  FiRefreshCw,
  FiCheckCircle,
  FiTruck,
  FiClock,
  FiArrowRight,
} from "react-icons/fi";

const Order = () => {
  const { url, token } = useContext(StoreContext);
  const [data, setdata] = useState([]);

  const fetchData = async () => {
    const response = await axios.post(
      url + "/api/order/userorder",
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setdata(response.data.data || []);
  };

  useEffect(() => {
    let ignore = false;
    async function loadOrders() {
      if (!token) return;
      const response = await axios.post(
        url + "/api/order/userorder",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!ignore) {
        setdata(response.data.data || []);
      }
    }
    loadOrders();
    return () => {
      ignore = true;
    };
  }, [token, url]);

  const getStepIndex = (status = "") => {
    const normalized = status.toLowerCase();
    if (normalized.includes("delivered")) return 2;
    if (normalized.includes("out for delivery")) return 1;
    return 0;
  };

  const deliveredCount = data.filter((o) =>
    (o.status || "").toLowerCase().includes("delivered")
  ).length;
  const activeCount = data.length - deliveredCount;

  return (
    <div className="myorder">
      <div className="ui-page-hero">
        <div>
          <h1>My Orders</h1>
          <p>
            Track active deliveries from kitchen preparation to your doorstep.
          </p>
        </div>
        {token && (
          <button
            type="button"
            className="orders-refresh-btn"
            onClick={fetchData}
          >
            <FiRefreshCw />
            <span>Refresh Status</span>
          </button>
        )}
      </div>

      {data.length > 0 && (
        <div className="orders-stats-row">
          <div className="order-stat-card">
            <span className="order-stat-label">Total Orders</span>
            <strong className="order-stat-value tabular-nums">
              {data.length}
            </strong>
          </div>
          <div className="order-stat-card">
            <span className="order-stat-label">In Progress</span>
            <strong className="order-stat-value tabular-nums">
              {activeCount}
            </strong>
          </div>
          <div className="order-stat-card">
            <span className="order-stat-label">Delivered</span>
            <strong className="order-stat-value tabular-nums">
              {deliveredCount}
            </strong>
          </div>
        </div>
      )}

      {data.length === 0 ? (
        <EmptyState
          icon={<FiPackage />}
          title="No orders placed yet"
          description="Once you complete a checkout, your order receipts and live delivery progress will appear here."
          action={
            <Link to="/" className="ui-btn-primary">
              <span>Browse Dishes</span>
              <FiArrowRight />
            </Link>
          }
        />
      ) : (
        <div className="orders-container">
          {data.map((order, idx) => {
            const step = getStepIndex(order.status);
            const orderDate = order.date
              ? new Date(order.date).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : null;

            return (
              <article
                key={order._id || idx}
                className="my-orders-order"
                style={{ "--stagger": `${Math.min(idx, 8) * 50}ms` }}
              >
                <div className="order-card-top">
                  <div className="order-card-identity">
                    <div className="order-parcel-badge">
                      <img src={assets.parcel_icon} alt="Order parcel" />
                    </div>
                    <div>
                      <div className="order-meta-row">
                        <span className="order-id-chip">
                          Order #{String(order._id || idx + 1).slice(-6).toUpperCase()}
                        </span>
                        {orderDate && (
                          <span className="order-date-text">{orderDate}</span>
                        )}
                      </div>
                      <p className="order-items-summary">
                        {order.items.map((item, index) =>
                          index === order.items.length - 1
                            ? `${item.name} × ${item.quantity}`
                            : `${item.name} × ${item.quantity}, `
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="order-card-metrics">
                    <div className="order-metric">
                      <span>Items</span>
                      <strong className="tabular-nums">
                        {order.items.length}
                      </strong>
                    </div>
                    <div className="order-metric">
                      <span>Amount</span>
                      <strong className="order-amount tabular-nums">
                        ${order.amount}.00
                      </strong>
                    </div>
                    <div className="order-status-wrap">
                      <span
                        className={`order-status-badge step-${step}`}
                      >
                        <span className="status-dot" />
                        {order.status}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="track-order-btn"
                      onClick={fetchData}
                    >
                      <FiRefreshCw />
                      <span>Track Order</span>
                    </button>
                  </div>
                </div>

                <div className="order-progress-track" aria-label="Order fulfillment progress">
                  <div className={`track-step ${step >= 0 ? "active" : ""}`}>
                    <FiClock />
                    <span>Food Processing</span>
                  </div>
                  <div className={`track-bar ${step >= 1 ? "filled" : ""}`} />
                  <div className={`track-step ${step >= 1 ? "active" : ""}`}>
                    <FiTruck />
                    <span>Out for Delivery</span>
                  </div>
                  <div className={`track-bar ${step >= 2 ? "filled" : ""}`} />
                  <div className={`track-step ${step >= 2 ? "active" : ""}`}>
                    <FiCheckCircle />
                    <span>Delivered</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Order;
